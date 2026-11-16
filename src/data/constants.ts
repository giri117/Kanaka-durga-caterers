export const CONTACTS = {
  primaryPhone: "7416122442",
  primaryPhoneFormatted: "+91 74161 22442",
  primaryTelLink: "tel:7416122442",
  
  dispatchPhone: "8686865943",
  dispatchPhoneFormatted: "+91 86868 65943",
  dispatchTelLink: "tel:8686865943",
  
  whatsappPhone: "8686865943",
  whatsappPhoneFormatted: "+91 86868 65943",

  targetEmail: "kanakadurgacaterings@gmail.com",
  
  whatsappPrimary: (message: string = "Hello Kanaka Durga Caterers, I would like to inquire about catering services for our upcoming event.") => 
    `https://wa.me/918686865943?text=${encodeURIComponent(message)}`,
    
  whatsappDispatch: (message: string = "Hello, I want to inquire about Worldwide Sweets & Pickles Export parcel rates and delivery.") => 
    `https://wa.me/918686865943?text=${encodeURIComponent(message)}`,
    
  googleReviewsUrl: "https://www.google.com/search?q=kanaka+durga+caterers+guntur&oq=&gs_lcrp=EgZjaHJvbWUqBggBEEUYOzIGCAAQRRg5MgYIARBFGDsyBggCECMYJzITCAMQLhivARjHARiRAhiABBiKBTINCAQQABiRAhiABBiKBTINCAUQLhiRAhiABBiKBTINCAYQLhiRAhiABBiKBTIKCAcQABiABBi0BzIHCAgQLhiABDIHCAkQABiABNIBCDQ1NzZqMGo0qAIAsAIB&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3a4a7563c6126855:0xcdf7a33373d92897,1,,,,",
};
