import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChefHat,
  Check,
  Cookie,
  Crown,
  CupSoda,
  Drumstick,
  Flame,
  IceCream,
  Layers,
  Leaf,
  Milk,
  Package,
  Plus,
  Search,
  Snowflake,
  Soup,
  Sparkles,
  Sunrise,
  Utensils,
  UtensilsCrossed,
  Wheat,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  fullMenuCatalog,
  getLocalizedMenuCatalog,
  MenuAddon,
  MenuCategory,
  MenuSubItem,
} from '../data/menuCatalog';
import { Language, translations } from '../data/translations';

interface FullMenuListProps {
  currentLang: Language;
  selectedDishes: string[];
  onToggleDish: (dishName: string) => void;
}

const CATEGORY_ICONS: Record<MenuCategory['iconKey'], React.ComponentType<{ className?: string }>> = {
  CupSoda,
  Sunrise,
  Soup,
  Flame,
  Drumstick,
  Leaf,
  UtensilsCrossed,
  Crown,
  Sparkles,
  Wheat,
  IceCream,
  Cookie,
  ChefHat,
  Layers,
  Package,
  Milk,
};

type DietFilter = 'all' | 'veg' | 'nonveg';
type BevTempFilter = 'all' | 'hot' | 'cold';

interface ActivePreviewModal {
  catId: string;
  groupId: string;
  subId: string;
}

function getLocalizedAddonLabel(addon: MenuAddon, lang: Language): string {
  if (lang === 'te') return addon.teluguName;
  if (lang === 'hi') return addon.hindiName;
  return addon.name;
}

export const FullMenuList: React.FC<FullMenuListProps> = ({
  currentLang,
  selectedDishes,
  onToggleDish,
}) => {
  const t = translations[currentLang];

  // Default to Breakfast (or first available category) so right panel always displays rich cards immediately
  const [activeCategoryId, setActiveCategoryId] = useState<string>('breakfast');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [bevTempFilter, setBevTempFilter] = useState<BevTempFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Track hovered & most-recently-toggled add-on per dish card for crisp live photo swaps
  const [hoveredAddonBySub, setHoveredAddonBySub] = useState<Record<string, string | null>>({});
  const [lastAddonBySub, setLastAddonBySub] = useState<Record<string, string | null>>({});
  const [activeModal, setActiveModal] = useState<ActivePreviewModal | null>(null);
  const [modalHoveredAddonId, setModalHoveredAddonId] = useState<string | null>(null);

  const modalPanelRef = useRef<HTMLDivElement | null>(null);
  const rightContentRef = useRef<HTMLDivElement | null>(null);



  // Canonical English lookup maps so QuoteForm stores consistent canonical names
  const canonicalLookups = useMemo(() => {
    const categoryTextMap = new Map<string, string>();
    const groupTextMap = new Map<string, string>();
    const subNameMap = new Map<string, string>();

    for (const cat of fullMenuCatalog) {
      categoryTextMap.set(
        cat.id,
        `${cat.title} ${cat.teluguTitle} ${cat.subtitle}`.toLowerCase()
      );
      for (const grp of cat.items) {
        groupTextMap.set(
          grp.id,
          `${grp.name} ${grp.teluguName} ${grp.subtitle}`.toLowerCase()
        );
        for (const sub of grp.subItems) {
          subNameMap.set(sub.id, sub.name);
        }
      }
    }

    return { categoryTextMap, groupTextMap, subNameMap };
  }, []);

  const localizedCatalog = useMemo(
    () => getLocalizedMenuCatalog(currentLang),
    [currentLang]
  );

  const selectedSet = useMemo(() => new Set(selectedDishes), [selectedDishes]);

  // Helper: resolve which image + active add-on preview should represent a dish card or modal
  const resolveSubPreview = useCallback(
    (
      sub: MenuSubItem,
      canonicalSubName: string,
      preferredHoveredAddonId?: string | null
    ): { imageUrl: string; previewedAddon: MenuAddon | null } => {
      if (sub.addons && sub.addons.length > 0) {
        // 1. Live hover over a topping chip has highest priority
        if (preferredHoveredAddonId) {
          const hoveredAddon = sub.addons.find(a => a.id === preferredHoveredAddonId);
          if (hoveredAddon) {
            return {
              imageUrl:
                sub.previewByAddon?.[hoveredAddon.id] ||
                hoveredAddon.image ||
                sub.image,
              previewedAddon: hoveredAddon,
            };
          }
        }

        // 2. Most recently clicked/selected topping for this dish (if still selected)
        const lastAddonId = lastAddonBySub[sub.id];
        if (lastAddonId) {
          const lastAddon = sub.addons.find(
            a =>
              a.id === lastAddonId &&
              selectedSet.has(`${canonicalSubName} — ${a.name}`)
          );
          if (lastAddon) {
            return {
              imageUrl:
                sub.previewByAddon?.[lastAddon.id] ||
                lastAddon.image ||
                sub.image,
              previewedAddon: lastAddon,
            };
          }
        }

        // 3. Fallback to any selected topping on this dish
        const selectedAddon = sub.addons.find(a =>
          selectedSet.has(`${canonicalSubName} — ${a.name}`)
        );
        if (selectedAddon) {
          return {
            imageUrl:
              sub.previewByAddon?.[selectedAddon.id] ||
              selectedAddon.image ||
              sub.image,
            previewedAddon: selectedAddon,
          };
        }
      }

      return { imageUrl: sub.image, previewedAddon: null };
    },
    [selectedSet, lastAddonBySub]
  );

  // First pass: filter strictly by dietFilter ('veg' removes all non-veg; 'nonveg' removes all veg)
  const dietMatchedCategories = useMemo(() => {
    return localizedCatalog
      .map(cat => {
        const filteredGroups = cat.items
          .map(grp => {
            const matchingSubs = grp.subItems.filter(sub => {
              if (dietFilter === 'veg') return sub.isVeg;
              if (dietFilter === 'nonveg') return !sub.isVeg;
              return true;
            });
            if (matchingSubs.length === 0) return null;
            return {
              ...grp,
              isVeg:
                dietFilter === 'veg'
                  ? true
                  : dietFilter === 'nonveg'
                  ? false
                  : grp.isVeg,
              subItems: matchingSubs,
            };
          })
          .filter((g): g is NonNullable<typeof g> => g !== null);

        if (filteredGroups.length === 0) return null;
        return {
          ...cat,
          items: filteredGroups,
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }, [localizedCatalog, dietFilter]);

  // Second pass: search query filter across categories (keeps left sidebar accurate with match counts)
  const searchMatchedCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return dietMatchedCategories;

    return dietMatchedCategories
      .map(cat => {
        const catMatches =
          cat.title.toLowerCase().includes(query) ||
          cat.teluguTitle.toLowerCase().includes(query) ||
          cat.subtitle.toLowerCase().includes(query) ||
          (canonicalLookups.categoryTextMap.get(cat.id)?.includes(query) ?? false);

        const filteredGroups = cat.items
          .map(grp => {
            const grpMatches =
              grp.name.toLowerCase().includes(query) ||
              grp.teluguName.toLowerCase().includes(query) ||
              grp.subtitle.toLowerCase().includes(query) ||
              (canonicalLookups.groupTextMap.get(grp.id)?.includes(query) ?? false);

            const filteredSubs = grp.subItems.filter(sub => {
              if (catMatches || grpMatches) return true;

              const canonicalSub =
                canonicalLookups.subNameMap.get(sub.id)?.toLowerCase() ?? '';
              const addonMatch =
                sub.addons?.some(
                  a =>
                    a.name.toLowerCase().includes(query) ||
                    a.teluguName.toLowerCase().includes(query) ||
                    a.hindiName.toLowerCase().includes(query)
                ) ?? false;

              return (
                sub.name.toLowerCase().includes(query) ||
                sub.teluguName.toLowerCase().includes(query) ||
                canonicalSub.includes(query) ||
                addonMatch
              );
            });

            if (filteredSubs.length === 0) return null;
            return {
              ...grp,
              subItems: filteredSubs,
            };
          })
          .filter((g): g is NonNullable<typeof g> => g !== null);

        if (filteredGroups.length === 0) return null;
        return {
          ...cat,
          items: filteredGroups,
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }, [dietMatchedCategories, searchQuery, canonicalLookups]);

  // Active category shown on the right panel (always falls back cleanly to first matching category)
  const activeCategory = useMemo(() => {
    if (searchMatchedCategories.length === 0) return null;
    return (
      searchMatchedCategories.find(c => c.id === activeCategoryId) ||
      searchMatchedCategories[0]
    );
  }, [searchMatchedCategories, activeCategoryId]);

  // Filtered category view for Beverages when Hot / Cold is selected
  const displayedActiveCategory = useMemo(() => {
    if (!activeCategory) return null;
    if (activeCategory.id !== 'beverages' || bevTempFilter === 'all') {
      return activeCategory;
    }

    const filteredGroups = activeCategory.items
      .map(grp => {
        const matchingSubs = grp.subItems.filter(
          sub => sub.temperature === bevTempFilter
        );
        if (matchingSubs.length === 0) return null;
        return {
          ...grp,
          subItems: matchingSubs,
        };
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);

    return {
      ...activeCategory,
      items: filteredGroups,
    };
  }, [activeCategory, bevTempFilter]);

  const totalMatchingDishes = useMemo(
    () =>
      searchMatchedCategories.reduce(
        (sum, cat) =>
          sum + cat.items.reduce((gSum, grp) => gSum + grp.subItems.length, 0),
        0
      ),
    [searchMatchedCategories]
  );

  // Locate the active category/group/sub-item for click-to-inspect preview modal
  const activeModalData = useMemo(() => {
    if (!activeModal) return null;
    const cat = dietMatchedCategories.find(c => c.id === activeModal.catId);
    if (!cat) return null;
    const grp = cat.items.find(g => g.id === activeModal.groupId);
    if (!grp) return null;
    const sub = grp.subItems.find(s => s.id === activeModal.subId) || grp.subItems[0];
    if (!sub) return null;
    return { cat, grp, sub };
  }, [activeModal, dietMatchedCategories]);

  // Escape key closes modal when intentionally opened via click
  useEffect(() => {
    if (!activeModalData || !activeModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setModalHoveredAddonId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal, activeModalData]);

  const closePreviewModal = useCallback(() => {
    setActiveModal(null);
    setModalHoveredAddonId(null);
  }, []);

  const openModalForDish = useCallback(
    (catId: string, groupId: string, subId: string) => {
      setModalHoveredAddonId(null);
      setActiveModal({ catId, groupId, subId });
    },
    []
  );

  const handleDietChange = (nextDiet: DietFilter) => {
    setDietFilter(nextDiet);
  };

  const handleSelectSidebarCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    // Scroll the right panel to the top so the first category & first item of the selected list appear cleanly
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        const targetEl = rightContentRef.current;
        if (!targetEl) return;
        const headerEl = document.querySelector('header');
        const offset = (headerEl ? headerEl.getBoundingClientRect().height : 120) + 12;
        const rectTop = targetEl.getBoundingClientRect().top;
        if (rectTop < offset - 6 || rectTop > offset + 120) {
          const top = rectTop + window.scrollY - offset;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      });
    }
  };

  const handleToggleSubDish = (
    subId: string,
    canonicalName: string,
    addonCanonicalNames?: string[]
  ) => {
    const isCurrentlySelected = selectedSet.has(canonicalName);
    onToggleDish(canonicalName);

    // If user unselects the base dish, clear any customized add-on items and remembered preview for it
    if (isCurrentlySelected) {
      setLastAddonBySub(prev => ({ ...prev, [subId]: null }));
      if (addonCanonicalNames) {
        for (const addonKey of addonCanonicalNames) {
          if (selectedSet.has(addonKey)) {
            onToggleDish(addonKey);
          }
        }
      }
    }
  };

  // Enforce mutually exclusive add-ons (e.g. Ghee vs Butter vs Cheese; Upma vs Jeedi Pappu Upma; White Ravva vs Godhuma Ravva)
  const handleToggleAddonWithExclusion = (
    sub: MenuSubItem,
    canonicalSubName: string,
    addon: MenuAddon
  ) => {
    const addonKey = `${canonicalSubName} — ${addon.name}`;
    const isAddonSelected = selectedSet.has(addonKey);

    // Ensure parent dish is selected whenever a customization is chosen
    if (!isAddonSelected && !selectedSet.has(canonicalSubName)) {
      onToggleDish(canonicalSubName);
    }

    // If turning on an exclusive add-on, deselect any sibling add-on in the same exclusiveGroup
    if (!isAddonSelected && addon.exclusiveGroup && sub.addons) {
      for (const sibling of sub.addons) {
        if (sibling.id !== addon.id && sibling.exclusiveGroup === addon.exclusiveGroup) {
          const siblingKey = `${canonicalSubName} — ${sibling.name}`;
          if (selectedSet.has(siblingKey)) {
            onToggleDish(siblingKey);
          }
        }
      }
    }

    onToggleDish(addonKey);
    setLastAddonBySub(prev => ({
      ...prev,
      [sub.id]: isAddonSelected ? null : addon.id,
    }));
  };

  const handleToggleGroupDishes = (subIds: string[]) => {
    const canonicalNames = subIds
      .map(id => canonicalLookups.subNameMap.get(id))
      .filter((name): name is string => Boolean(name));

    const allSelected =
      canonicalNames.length > 0 &&
      canonicalNames.every(name => selectedSet.has(name));

    for (const name of canonicalNames) {
      if (allSelected) {
        if (selectedSet.has(name)) {
          onToggleDish(name);
        }
      } else if (!selectedSet.has(name)) {
        onToggleDish(name);
      }
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setDietFilter('all');
    setBevTempFilter('all');
    setActiveCategoryId('breakfast');
  };

  const isSearchOrFilterActive =
    searchQuery.trim().length > 0 ||
    dietFilter !== 'all' ||
    (activeCategory?.id === 'beverages' && bevTempFilter !== 'all');

  const sambarCanonicalName =
    canonicalLookups.subNameMap.get('bf-sambar') || 'Sambar';
  const isSambarAdded = selectedSet.has(sambarCanonicalName);

  // Modal derived resolution values
  const modalCanonicalName = activeModalData
    ? canonicalLookups.subNameMap.get(activeModalData.sub.id) || activeModalData.sub.name
    : '';
  const isModalSubSelected = modalCanonicalName ? selectedSet.has(modalCanonicalName) : false;
  const modalAddonKeys = activeModalData?.sub.addons?.map(
    a => `${modalCanonicalName} — ${a.name}`
  );
  const modalPreview = activeModalData
    ? resolveSubPreview(activeModalData.sub, modalCanonicalName, modalHoveredAddonId)
    : null;

  return (
    <section
      id="menu-list"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36 border-t border-[#2B2419]"
    >
      {/* Centered Single-Language Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span
            className="h-[1px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#D4AF37]"
            aria-hidden="true"
          />
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#E5C158]">
            <Utensils className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.menuList.badge}</span>
          </span>
          <span
            className="h-[1px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#D4AF37]"
            aria-hidden="true"
          />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#F7F1E5] leading-tight text-balance">
          {t.menuList.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#D4C8B6] leading-relaxed">
          {t.menuList.sub}
        </p>
      </div>

      {/* Search & Dietary Filter Toolbar */}
      <div className="bg-[#181613] rounded-xl border border-[#332B1E] p-4 mb-6 space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#A89984] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t.menuList.searchPh}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#11100E] border border-[#332B1E] focus:border-[#D4AF37] text-sm text-[#F7F1E5] placeholder:text-[#8E7F6B] outline-none transition-colors"
              aria-label={t.menuList.searchPh}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-[#A89984] hover:text-[#F7F1E5] cursor-pointer outline-none"
                aria-label="Clear menu search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Diet Filter Segmented Controls */}
          <div
            className="inline-flex items-center p-1 rounded-lg bg-[#11100E] border border-[#2B2419] self-start lg:self-auto shrink-0"
            role="group"
            aria-label="Dietary filter"
          >
            <button
              type="button"
              onClick={() => handleDietChange('all')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                dietFilter === 'all'
                  ? 'bg-[#D4AF37] text-[#141210]'
                  : 'text-[#D4C8B6] hover:text-[#F7DF94]'
              }`}
            >
              {t.menuList.allDiet}
            </button>
            <button
              type="button"
              onClick={() => handleDietChange('veg')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                dietFilter === 'veg'
                  ? 'bg-[#256D47] text-white'
                  : 'text-[#D4C8B6] hover:text-[#6EE7B7]'
              }`}
            >
              {t.menuList.vegOnly}
            </button>
            <button
              type="button"
              onClick={() => handleDietChange('nonveg')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                dietFilter === 'nonveg'
                  ? 'bg-[#A14B1A] text-white'
                  : 'text-[#D4C8B6] hover:text-[#E5C158]'
              }`}
            >
              {t.menuList.nonVegOnly}
            </button>
          </div>
        </div>

        {/* Status Summary Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#2B2419] text-xs text-[#A89984] tabular-nums">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#E5C158]">
              {searchMatchedCategories.length} / {dietMatchedCategories.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {totalMatchingDishes} {t.menuList.dishesWord}
            </span>
            {selectedDishes.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#6EE7B7] font-semibold">
                  {selectedDishes.length} {t.menuList.selectedWord}
                </span>
              </>
            )}
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline text-[#A89984]">
              {t.menuList.hoverMobileHint}
            </span>
          </div>

          {isSearchOrFilterActive && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-semibold text-[#E5C158] hover:underline cursor-pointer outline-none"
            >
              {t.menuList.clearFilters}
            </button>
          )}
        </div>
      </div>

      {/* Master-Detail Split View: Left Side All Menus List -> Right Side Cards Grid */}
      {searchMatchedCategories.length === 0 || !activeCategory || !displayedActiveCategory ? (
        <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-10 text-center">
          <p className="text-sm sm:text-base text-[#D4C8B6] mb-4">
            {t.menuList.noResults}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer outline-none"
          >
            {t.menuList.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Complete Vertical Menu Category Directory */}
          <aside
            className="lg:col-span-3 lg:sticky lg:top-32 bg-[#181613] rounded-2xl border border-[#332B1E] overflow-hidden"
            aria-label={t.menuList.allCategories}
          >
            <div className="px-4 py-3.5 bg-[#141210] border-b border-[#2B2419] flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E5C158]">
                {t.menuList.allCategoriesShort}
              </span>
              <span className="text-[11px] font-semibold text-[#A89984] tabular-nums">
                {searchMatchedCategories.length}
              </span>
            </div>

            <nav className="p-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
              {searchMatchedCategories.map(cat => {
                const IconComp = CATEGORY_ICONS[cat.iconKey];
                const isActive = cat.id === activeCategory.id;
                const displayCat = isActive ? displayedActiveCategory : cat;
                const totalInCategory = displayCat.items.reduce(
                  (sum, grp) => sum + grp.subItems.length,
                  0
                );
                const selectedInCat = cat.items.reduce(
                  (sum, grp) =>
                    sum +
                    grp.subItems.filter(sub => {
                      const cName = canonicalLookups.subNameMap.get(sub.id);
                      return cName ? selectedSet.has(cName) : false;
                    }).length,
                  0
                );

                return (
                  <div key={cat.id} className="col-span-1">
                    <button
                      type="button"
                      onClick={() => handleSelectSidebarCategory(cat.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer outline-none ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#141210] shadow-md'
                          : 'bg-[#141210]/70 text-[#F7F1E5] hover:bg-[#241F17] border border-transparent hover:border-[#D4AF37]/30'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <IconComp
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-[#141210]' : 'text-[#D4AF37]'
                          }`}
                        />
                        <span className="text-xs sm:text-sm font-semibold truncate">
                          {cat.title}
                        </span>
                      </span>

                      <span className="flex items-center gap-1.5 shrink-0 tabular-nums">
                        {selectedInCat > 0 && (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              isActive
                                ? 'bg-[#141210] text-[#E5C158]'
                                : 'bg-[#256D47] text-white'
                            }`}
                          >
                            {selectedInCat}
                          </span>
                        )}
                        <span
                          className={`text-[11px] font-semibold ${
                            isActive ? 'text-[#141210]/80' : 'text-[#A89984]'
                          }`}
                        >
                          {totalInCategory}
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </nav>
          </aside>

          {/* RIGHT COLUMN: Selected Menu's Items Rendered in Distinct Enlarge-on-Hover Cards */}
          <div ref={rightContentRef} className="lg:col-span-9 min-w-0 space-y-6">
            {/* Active Category Banner */}
            <div className="bg-[#181613] rounded-2xl border border-[#D4AF37]/30 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#241F17] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                  {(() => {
                    const ActiveIcon = CATEGORY_ICONS[displayedActiveCategory.iconKey];
                    return <ActiveIcon className="w-5 h-5 text-[#E5C158]" />;
                  })()}
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F7F1E5] leading-snug">
                    {displayedActiveCategory.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A89984] mt-0.5 truncate">
                    {displayedActiveCategory.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {/* Hot / Cold / All Filter Segmented Control inside Beverages */}
                {displayedActiveCategory.id === 'beverages' && (
                  <div
                    className="inline-flex items-center p-1 rounded-lg bg-[#11100E] border border-[#2B2419]"
                    role="group"
                    aria-label={t.menuList.beveragesTempAria}
                  >
                    <button
                      type="button"
                      onClick={() => setBevTempFilter('all')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        bevTempFilter === 'all'
                          ? 'bg-[#D4AF37] text-[#141210]'
                          : 'text-[#D4C8B6] hover:text-[#F7DF94]'
                      }`}
                    >
                      <CupSoda className="w-3.5 h-3.5" />
                      <span>{t.menuList.tempAll}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBevTempFilter('hot')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        bevTempFilter === 'hot'
                          ? 'bg-[#C26A27] text-white'
                          : 'text-[#D4C8B6] hover:text-[#F5B076]'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>{t.menuList.tempHot}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBevTempFilter('cold')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        bevTempFilter === 'cold'
                          ? 'bg-[#2C7A94] text-white'
                          : 'text-[#D4C8B6] hover:text-[#7ED0EA]'
                      }`}
                    >
                      <Snowflake className="w-3.5 h-3.5" />
                      <span>{t.menuList.tempCold}</span>
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs text-[#D4C8B6] tabular-nums shrink-0">
                  <span>
                    {displayedActiveCategory.items.length} {t.menuList.groupsWord}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#E5C158]">
                    {displayedActiveCategory.items.reduce(
                      (sum, grp) => sum + grp.subItems.length,
                      0
                    )}{' '}
                    {t.menuList.dishesWord}
                  </span>
                </div>
              </div>
            </div>

            {/* Section Groups within Selected Menu */}
            {displayedActiveCategory.items.length === 0 ? (
              <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-8 text-center">
                <p className="text-sm text-[#D4C8B6] mb-3">
                  {t.menuList.noResults}
                </p>
                <button
                  type="button"
                  onClick={() => setBevTempFilter('all')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer outline-none"
                >
                  {t.menuList.tempAll}
                </button>
              </div>
            ) : (
              displayedActiveCategory.items.map(group => {
              const groupSubIds = group.subItems.map(s => s.id);
              const groupAllSelected =
                groupSubIds.length > 0 &&
                groupSubIds.every(id => {
                  const cName = canonicalLookups.subNameMap.get(id);
                  return cName ? selectedSet.has(cName) : false;
                });

              const isChutneysSection = group.id === 'bf-chutneys-podis';

              return (
                <div
                  key={group.id}
                  id={`menu-group-${group.id}`}
                  className="bg-[#181613] rounded-2xl border border-[#332B1E] p-4 sm:p-5 scroll-mt-36"
                >
                  {/* Group Section Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#2B2419]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-9 rounded-lg overflow-hidden border border-[#D4AF37]/30 bg-[#0E0D0B] shrink-0">
                        {group.image ? (
                          <img
                            src={group.image}
                            alt={group.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : null}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-serif text-base sm:text-lg font-bold text-[#F7F1E5] leading-snug">
                          {group.name}
                        </h4>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#A89984] mt-0.5 tabular-nums">
                          <span>{group.subtitle}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              group.isVeg
                                ? 'text-[#6EE7B7] font-semibold'
                                : 'text-[#E5C158] font-semibold'
                            }
                          >
                            {group.isVeg
                              ? t.specialities.pureVeg
                              : t.specialities.nonVeg}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleGroupDishes(groupSubIds)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                        groupAllSelected
                          ? 'bg-[#256D47] text-white'
                          : 'bg-[#241F17] text-[#E5C158] border border-[#D4AF37]/35 hover:bg-[#D4AF37] hover:text-[#141210]'
                      }`}
                    >
                      {groupAllSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{t.menuList.allAddedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.menuList.selectGroupBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Dedicated Hot Sambar Add-On Banner inside Breakfast Chutneys */}
                  {isChutneysSection && (
                    <div className="mb-4 p-3 rounded-xl bg-[#141210] border border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src="/assets/menu/sambar_bowl.jpg"
                          alt={t.menuList.pairSambarPrompt}
                          referrerPolicy="no-referrer"
                          className="w-12 h-9 rounded-md object-cover border border-[#332B1E] shrink-0"
                          loading="lazy"
                        />
                        <span className="text-xs sm:text-sm font-semibold text-[#F7F1E5]">
                          {t.menuList.pairSambarPrompt}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleDish(sambarCanonicalName)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                          isSambarAdded
                            ? 'bg-[#256D47] text-white'
                            : 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210]'
                        }`}
                      >
                        {isSambarAdded
                          ? t.menuList.sambarAddedBtn
                          : t.menuList.addSambarBtn}
                      </button>
                    </div>
                  )}

                  {/* Distinct Cards Grid: Image + Bottom (Name + Add '+' Button) + Smooth 5-10px Hover Enlargement */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                    {group.subItems.map(sub => {
                      const canonicalSubName =
                        canonicalLookups.subNameMap.get(sub.id) || sub.name;
                      const isSelected = selectedSet.has(canonicalSubName);
                      const hasAddons = Boolean(
                        sub.addons && sub.addons.length > 0
                      );
                      const addonCanonicalKeys = sub.addons?.map(
                        a => `${canonicalSubName} — ${a.name}`
                      );

                      const { imageUrl, previewedAddon } = resolveSubPreview(
                        sub,
                        canonicalSubName,
                        hoveredAddonBySub[sub.id]
                      );

                      return (
                        <div
                          key={sub.id}
                          className={`relative rounded-xl border flex flex-col overflow-hidden transform-gpu transition-all duration-200 ease-out hover:scale-[1.035] hover:-translate-y-1.5 hover:z-10 hover:shadow-[0_16px_32px_rgba(0,0,0,0.7)] ${
                            isSelected
                              ? 'bg-[#241F17] border-[#D4AF37]/80 shadow-md'
                              : 'bg-[#141210] border-[#2E261B] hover:border-[#D4AF37]/75'
                          }`}
                        >
                          {/* Top Dish Image Area (Hover enlarges card only; Click opens larger photo + section menu) */}
                          <div
                            role="button"
                            tabIndex={0}
                            aria-label={`${sub.name} — ${t.menuList.previewDishAria}`}
                            onClick={() =>
                              openModalForDish(
                                displayedActiveCategory.id,
                                group.id,
                                sub.id
                              )
                            }
                            onKeyDown={e => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                openModalForDish(
                                  displayedActiveCategory.id,
                                  group.id,
                                  sub.id
                                );
                              }
                            }}
                            className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0D0B] border-b border-[#241F17] cursor-pointer select-none group/photo outline-none"
                          >
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt={
                                  previewedAddon
                                    ? `${sub.name} (${getLocalizedAddonLabel(
                                        previewedAddon,
                                        currentLang
                                      )})`
                                    : sub.name
                                }
                                referrerPolicy="no-referrer"
                                draggable={false}
                                className="w-full h-full object-cover pointer-events-none"
                                loading="lazy"
                              />
                            ) : (
                              <div
                                className="w-full h-full bg-[#0E0D0B]"
                                aria-hidden="true"
                              />
                            )}

                            {/* FSSAI Veg / Non-Veg Mark */}
                            <span
                              className="absolute top-2.5 left-2.5 w-6 h-6 rounded-md bg-[#11100E]/85 border border-[#332B1E] flex items-center justify-center pointer-events-none"
                              aria-label={
                                sub.isVeg
                                  ? t.specialities.pureVeg
                                  : t.specialities.nonVeg
                              }
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                                  sub.isVeg
                                    ? 'border-[#34D399]'
                                    : 'border-[#E06C4D]'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    sub.isVeg
                                      ? 'bg-[#34D399]'
                                      : 'bg-[#E06C4D]'
                                  }`}
                                />
                              </span>
                            </span>

                            {/* Inspect / Enlarge Affordance */}
                            <span
                              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-md bg-[#11100E]/80 border border-[#D4AF37]/30 text-[#E5C158] flex items-center justify-center opacity-85 group-hover/photo:opacity-100 group-hover/photo:bg-[#D4AF37] group-hover/photo:text-[#141210] transition-colors pointer-events-none"
                              aria-hidden="true"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                            </span>

                            {/* Active Topping Label Strip */}
                            {previewedAddon && (
                              <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-black/90 via-black/75 to-transparent text-[11px] font-semibold text-[#F7DF94] pointer-events-none truncate">
                                {t.menuList.previewingAddonPrefix}{' '}
                                {getLocalizedAddonLabel(
                                  previewedAddon,
                                  currentLang
                                )}
                              </div>
                            )}
                          </div>

                          {/* Card Bottom Bar: Item Name + '+' Add Symbol Button */}
                          <div className="p-3.5 flex items-center justify-between gap-2.5">
                            <div className="min-w-0">
                              <h5
                                className={`text-sm font-semibold leading-snug line-clamp-2 ${
                                  isSelected ? 'text-[#F7DF94]' : 'text-[#F7F1E5]'
                                }`}
                              >
                                {sub.name}
                              </h5>
                              {hasAddons && !isSelected && (
                                <p className="text-[11px] text-[#A89984] mt-0.5 truncate">
                                  {t.menuList.addonsAvailableHint}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                handleToggleSubDish(
                                  sub.id,
                                  canonicalSubName,
                                  addonCanonicalKeys
                                )
                              }
                              aria-label={
                                isSelected
                                  ? `${t.menuList.addedBtn}: ${sub.name}`
                                  : `${t.menuList.selectBtn}: ${sub.name}`
                              }
                              aria-pressed={isSelected}
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer outline-none ${
                                isSelected
                                  ? 'bg-[#256D47] text-white shadow-sm'
                                  : 'bg-[#1C1915] text-[#E5C158] border border-[#D4AF37]/45 hover:bg-[#D4AF37] hover:text-[#141210] hover:border-[#D4AF37]'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              ) : (
                                <Plus className="w-4 h-4 stroke-[2.5]" />
                              )}
                            </button>
                          </div>

                          {/* Customizable Sub-Menu Revealed When Selected (with Mutual Exclusion & Live Previews) */}
                          {hasAddons && isSelected && sub.addons && (
                            <div className="px-3.5 pb-3.5 pt-0">
                              <div className="p-2.5 rounded-lg bg-[#11100E] border border-[#D4AF37]/30 space-y-2">
                                <p className="text-[11px] font-semibold text-[#E5C158] truncate">
                                  {t.menuList.customizePrefix} {sub.name}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                  {sub.addons.map(addon => {
                                    const addonCanonicalKey = `${canonicalSubName} — ${addon.name}`;
                                    const isAddonSelected =
                                      selectedSet.has(addonCanonicalKey);
                                    const addonThumb =
                                      sub.previewByAddon?.[addon.id] ||
                                      addon.image;
                                    const addonLabel = getLocalizedAddonLabel(
                                      addon,
                                      currentLang
                                    );

                                    return (
                                      <button
                                        key={addon.id}
                                        type="button"
                                        onMouseEnter={() =>
                                          setHoveredAddonBySub(prev => ({
                                            ...prev,
                                            [sub.id]: addon.id,
                                          }))
                                        }
                                        onMouseLeave={() =>
                                          setHoveredAddonBySub(prev => ({
                                            ...prev,
                                            [sub.id]: null,
                                          }))
                                        }
                                        onClick={() =>
                                          handleToggleAddonWithExclusion(
                                            sub,
                                            canonicalSubName,
                                            addon
                                          )
                                        }
                                        className={`inline-flex items-center gap-1.5 pr-2 pl-1 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                                          isAddonSelected
                                            ? 'bg-[#256D47] text-white'
                                            : 'bg-[#1C1915] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/70 hover:text-[#F7DF94]'
                                        }`}
                                      >
                                        {addonThumb ? (
                                          <img
                                            src={addonThumb}
                                            alt={addonLabel}
                                            referrerPolicy="no-referrer"
                                            className="w-5 h-4 rounded-[3px] object-cover shrink-0"
                                            loading="lazy"
                                          />
                                        ) : null}
                                        <span>{addonLabel}</span>
                                        {isAddonSelected ? (
                                          <Check className="w-3 h-3 shrink-0" />
                                        ) : (
                                          <Plus className="w-3 h-3 text-[#D4AF37] shrink-0" />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
              })
            )}
          </div>
        </div>
      )}

      {/* Centered Screen Modal (Opened Only on Click): Enlarged Photo + Live Add-On Previews + Complete Section Menu */}
      {activeModal && activeModalData && modalPreview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-preview-modal-title"
          onClick={closePreviewModal}
        >
          <div
            ref={modalPanelRef}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-[#161310] border border-[#D4AF37]/45 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#11100E] border-b border-[#2B2419] flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] truncate">
                  {activeModalData.cat.title} · {activeModalData.grp.name}
                </p>
                <h3
                  id="dish-preview-modal-title"
                  className="font-serif text-lg sm:text-xl font-bold text-[#F7F1E5] truncate mt-0.5"
                >
                  {activeModalData.sub.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={closePreviewModal}
                aria-label={t.menuList.closeModalLabel}
                className="p-2 rounded-lg bg-[#1C1915] border border-[#332B1E] text-[#D4C8B6] hover:text-[#F7F1E5] hover:border-[#D4AF37] cursor-pointer outline-none shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Dual-Column Body */}
            <div className="overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Left: Enlarged Live Dish Preview & Select Control */}
              <div className="md:col-span-7 space-y-3.5">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#0E0D0B]">
                  {modalPreview.imageUrl ? (
                    <img
                      src={modalPreview.imageUrl}
                      alt={
                        modalPreview.previewedAddon
                          ? `${activeModalData.sub.name} — ${getLocalizedAddonLabel(
                              modalPreview.previewedAddon,
                              currentLang
                            )}`
                          : activeModalData.sub.name
                      }
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0E0D0B]" aria-hidden="true" />
                  )}

                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#11100E]/85 border border-[#332B1E] text-xs font-semibold text-[#F7F1E5]">
                    <span
                      className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center ${
                        activeModalData.sub.isVeg
                          ? 'border-[#34D399]'
                          : 'border-[#E06C4D]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          activeModalData.sub.isVeg
                            ? 'bg-[#34D399]'
                            : 'bg-[#E06C4D]'
                        }`}
                      />
                    </span>
                    <span>
                      {activeModalData.sub.isVeg
                        ? t.specialities.pureVeg
                        : t.specialities.nonVeg}
                    </span>
                  </span>

                  {modalPreview.previewedAddon && (
                    <div className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 bg-gradient-to-t from-black/90 via-black/75 to-transparent text-xs sm:text-sm font-semibold text-[#F7DF94]">
                      {t.menuList.previewingAddonPrefix}{' '}
                      {getLocalizedAddonLabel(modalPreview.previewedAddon, currentLang)}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#11100E] border border-[#2B2419]">
                  <div className="min-w-0">
                    <h4 className="font-serif text-lg font-bold text-[#F7F1E5]">
                      {activeModalData.sub.name}
                    </h4>
                    <p className="text-xs text-[#A89984] mt-0.5">
                      {activeModalData.grp.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleToggleSubDish(
                        activeModalData.sub.id,
                        modalCanonicalName,
                        modalAddonKeys
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap outline-none ${
                      isModalSubSelected
                        ? 'bg-[#256D47] text-white'
                        : 'bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210]'
                    }`}
                  >
                    {isModalSubSelected ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t.menuList.addedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>{t.menuList.selectBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right: Add-On Toppings Live Previews + Complete Section Menu */}
              <div className="md:col-span-5 flex flex-col gap-4">
                {activeModalData.sub.addons && activeModalData.sub.addons.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-[#11100E] border border-[#D4AF37]/30 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                      {t.menuList.addonsPreviewTitle}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {activeModalData.sub.addons.map(addon => {
                        const addonKey = `${modalCanonicalName} — ${addon.name}`;
                        const isAddonSelected = selectedSet.has(addonKey);
                        const addonThumb =
                          activeModalData.sub.previewByAddon?.[addon.id] ||
                          addon.image;
                        const addonLabel = getLocalizedAddonLabel(addon, currentLang);

                        return (
                          <button
                            key={addon.id}
                            type="button"
                            onMouseEnter={() => setModalHoveredAddonId(addon.id)}
                            onMouseLeave={() => setModalHoveredAddonId(null)}
                            onClick={() => {
                              setModalHoveredAddonId(addon.id);
                              handleToggleAddonWithExclusion(
                                activeModalData.sub,
                                modalCanonicalName,
                                addon
                              );
                            }}
                            className={`flex items-center gap-2 p-1.5 rounded-lg text-left text-xs font-semibold transition-colors cursor-pointer outline-none ${
                              isAddonSelected
                                ? 'bg-[#256D47] text-white border border-[#34D399]/50'
                                : 'bg-[#1C1915] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/70 hover:text-[#F7DF94]'
                            }`}
                          >
                            {addonThumb ? (
                              <img
                                src={addonThumb}
                                alt={addonLabel}
                                referrerPolicy="no-referrer"
                                className="w-8 h-6 rounded object-cover shrink-0"
                              />
                            ) : null}
                            <span className="truncate flex-1">{addonLabel}</span>
                            {isAddonSelected ? (
                              <Check className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <Plus className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Complete Section Menu */}
                <div className="flex-1 flex flex-col min-h-0 rounded-xl bg-[#11100E] border border-[#2B2419] overflow-hidden">
                  <div className="px-3.5 py-2.5 bg-[#181613] border-b border-[#2B2419] flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158] truncate">
                      {t.menuList.sectionMenuTitle}: {activeModalData.grp.name}
                    </span>
                    <span className="text-[11px] font-semibold text-[#A89984] tabular-nums shrink-0">
                      {activeModalData.grp.subItems.length}
                    </span>
                  </div>

                  <ul className="divide-y divide-[#2B2419]/80 overflow-y-auto max-h-60 md:max-h-72 list-none m-0 p-0">
                    {activeModalData.grp.subItems.map(item => {
                      const itemCanonical =
                        canonicalLookups.subNameMap.get(item.id) || item.name;
                      const isItemSelected = selectedSet.has(itemCanonical);
                      const isViewing = item.id === activeModalData.sub.id;
                      const itemAddonKeys = item.addons?.map(
                        a => `${itemCanonical} — ${a.name}`
                      );
                      const { imageUrl: itemThumb } = resolveSubPreview(
                        item,
                        itemCanonical
                      );

                      return (
                        <li
                          key={item.id}
                          className={`flex items-center justify-between gap-2.5 px-3 py-2 transition-colors ${
                            isViewing ? 'bg-[#241F17]' : 'hover:bg-[#181613]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setModalHoveredAddonId(null);
                              setActiveModal({
                                catId: activeModalData.cat.id,
                                groupId: activeModalData.grp.id,
                                subId: item.id,
                              });
                            }}
                            className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer outline-none"
                          >
                            <div className="w-10 h-8 rounded border border-[#332B1E] bg-[#0E0D0B] overflow-hidden shrink-0">
                              {itemThumb ? (
                                <img
                                  src={itemThumb}
                                  alt={item.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              ) : null}
                            </div>
                            <span className="min-w-0">
                              <span
                                className={`block text-xs font-semibold truncate ${
                                  isViewing ? 'text-[#F7DF94]' : 'text-[#F7F1E5]'
                                }`}
                              >
                                {item.name}
                              </span>
                              <span className="block text-[10px] text-[#A89984]">
                                {item.isVeg
                                  ? t.specialities.pureVeg
                                  : t.specialities.nonVeg}
                              </span>
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSubDish(
                                item.id,
                                itemCanonical,
                                itemAddonKeys
                              )
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 outline-none ${
                              isItemSelected
                                ? 'bg-[#256D47] text-white'
                                : 'bg-[#1C1915] text-[#E5C158] border border-[#332B1E] hover:bg-[#D4AF37] hover:text-[#141210]'
                            }`}
                          >
                            {isItemSelected ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>{t.menuList.addedBtn}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>{t.menuList.selectBtn}</span>
                              </>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
