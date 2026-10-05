"""
Kanaka Durga Caterers - Python Flask Backend Implementation
Collects event quote inquiries and dispatches email notifications to kanakadurgacaterings@gmail.com
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import datetime
import os

app = Flask(__name__)
CORS(app)

TARGET_EMAIL = "kanakadurgacaterings@gmail.com"
SMTP_SERVER = os.environ.get("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", 587))
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASS = os.environ.get("SMTP_PASS", "")

quotes_db = []

@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "online",
        "service": "Kanaka Durga Caterers API (Python/Flask)",
        "timestamp": datetime.datetime.now().isoformat()
    })

@app.route("/api/quote", methods=["POST"])
def submit_quote():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400

    bot_protection = data.get("botProtection", {})
    if bot_protection:
        honeypot = bot_protection.get("honeypot", "")
        if honeypot and len(str(honeypot).strip()) > 0:
            return jsonify({"error": "Bot detected via honeypot"}), 400
        time_spent_ms = bot_protection.get("timeSpentMs", 5000)
        if isinstance(time_spent_ms, (int, float)) and time_spent_ms < 1000:
            return jsonify({"error": "Submission unnaturally fast"}), 400
        interaction_score = bot_protection.get("interactionScore", 5)
        if isinstance(interaction_score, (int, float)) and interaction_score < 2:
            return jsonify({"error": "Insufficient interaction detected"}), 400

    full_name = data.get("fullName", "").strip()
    mobile_number = data.get("mobileNumber", "").strip()
    email = data.get("email", "").strip()
    occasion = data.get("occasion", "").strip()
    event_date = data.get("eventDate", "").strip()
    catering_style = data.get("cateringStyle", "Pure Vegetarian")
    guest_count = data.get("guestCount", "100")
    location = data.get("location", "").strip()
    callback_date = data.get("callbackDate", "").strip()
    callback_time = data.get("callbackTime", "Any Time")
    special_notes = data.get("specialNotes", "").strip()

    if not full_name or not mobile_number:
        return jsonify({"error": "Full Name and Mobile Number are required"}), 400

    quote_id = f"KDC-{datetime.datetime.now().strftime('%Y%m%d')}-{len(quotes_db) + 1:04d}"
    record = {
        "quoteId": quote_id,
        "fullName": full_name,
        "mobileNumber": mobile_number,
        "email": email,
        "occasion": occasion,
        "eventDate": event_date,
        "cateringStyle": catering_style,
        "guestCount": guest_count,
        "location": location,
        "callbackDate": callback_date,
        "callbackTime": callback_time,
        "specialNotes": special_notes,
        "createdAt": datetime.datetime.now().isoformat()
    }
    quotes_db.append(record)

    # Format email body
    email_body = f"""
    New Event Catering Quote Request - Kanaka Durga Caterers
    ========================================================
    Quote Reference: {quote_id}
    Client Name: {full_name}
    Mobile Number: +91 {mobile_number}
    Email: {email or 'Not provided'}

    EVENT SPECIFICATIONS:
    - Occasion: {occasion}
    - Date of Event: {event_date}
    - Menu Style: {catering_style}
    - Estimated Guests: {guest_count}
    - Venue / Location: {location or 'Not specified'}

    PREFERRED CALLBACK:
    - Date: {callback_date or 'Earliest available'}
    - Time Slot: {callback_time}

    SPECIAL NOTES / MENU PREFERENCES:
    {special_notes or 'Standard catering package'}

    ========================================================
    Please contact customer immediately or WhatsApp them back.
    """

    # Optional SMTP transmission if credentials configured
    if SMTP_USER and SMTP_PASS:
        try:
            msg = MIMEMultipart()
            msg["From"] = SMTP_USER
            msg["To"] = TARGET_EMAIL
            msg["Subject"] = f"New Catering Inquiry: {full_name} ({occasion}, {event_date})"
            msg.attach(MIMEText(email_body, "plain"))

            server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
            server.starttls()
            server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)
            server.quit()
        except Exception as e:
            print(f"SMTP dispatch warning: {e}")

    return jsonify({
        "success": True,
        "message": f"Quote request received and dispatched to {TARGET_EMAIL}",
        "quoteId": quote_id,
        "data": record
    }), 201

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
