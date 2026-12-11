import logging
import os

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request
from google import genai

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 1 * 1024 * 1024  # 1 MB request limit

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")
client = genai.Client(api_key=API_KEY) if API_KEY else None


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/chat")
def chat():
    if client is None:
        return jsonify({
            "error": "Gemini API key is not configured. Add GEMINI_API_KEY to your .env file."
        }), 500

    payload = request.get_json(silent=True) or {}
    message = payload.get("message", "")
    previous_interaction_id = payload.get("previous_interaction_id")

    if not isinstance(message, str):
        return jsonify({"error": "Message must be text."}), 400

    message = message.strip()
    if not message:
        return jsonify({"error": "Please enter a message."}), 400

    if len(message) > 10000:
        return jsonify({"error": "Message is too long. Please keep it under 10,000 characters."}), 400

    if previous_interaction_id is not None and not isinstance(previous_interaction_id, str):
        return jsonify({"error": "Invalid conversation reference."}), 400

    try:
        # Gemini Interactions API: follows Google's current recommended API pattern.
        interaction = client.interactions.create(
            model=MODEL,
            input=message,
            previous_interaction_id=previous_interaction_id or None,
        )
        reply = interaction.output_text or "The AI returned an empty response."
        return jsonify({
            "reply": reply,
            "interaction_id": interaction.id,
        })
    except Exception:
        logger.exception("Gemini Interactions API request failed")
        return jsonify({
            "error": "The AI service could not respond. Check your API key, model, or connection and try again."
        }), 502


if __name__ == "__main__":
    # Debug is disabled by default. Enable only for local development if needed.
    app.run(host="127.0.0.1", port=5000, debug=os.getenv("FLASK_DEBUG") == "1")
