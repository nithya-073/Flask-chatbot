
import os

from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

app = Flask(__name__)

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise RuntimeError("GROQ_API_KEY is missing. Check your .env file.")

client = Groq(api_key=api_key)

SYSTEM_PROMPT = """
You are a helpful AI assistant.
Answer clearly and accurately.
Explain difficult concepts in simple language.
If you do not know something, admit it.
"""

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "Invalid request"}), 400

        message = data.get("message", "").strip()
        history = data.get("history", [])

        if not message:
            return jsonify({"error": "Message cannot be empty"}), 400

        # Build conversation messages
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT}
        ]

        # Include previous conversation
        for item in history:
            if item.get("role") in ["user", "assistant"]:
                messages.append({
                    "role": item["role"],
                    "content": str(item.get("content", ""))
                })

        # Add current user message
        messages.append({
            "role": "user",
            "content": message
        })

        # Send request to Groq
        response = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=messages,
            temperature=0.7,
            max_tokens=1024
        )

        reply = response.choices[0].message.content

        return jsonify({"reply": reply})

    except Exception as e:
        app.logger.exception("Chat request failed")
        return jsonify({
            "error": "Something went wrong while generating the response."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
