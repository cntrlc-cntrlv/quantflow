from flask import Flask, request, jsonify, Response
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv
import os

# Load environment variables from .env
load_dotenv()

app = Flask(__name__)
CORS(app)

# ✅ Initialize client (automatically loads GROQ_API_KEY from env)
client = Groq()

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "")

    if not user_message.strip():
        return jsonify({"error": "Empty message"}), 400

    def generate():
        try:
            # ✅ Use your working Groq config here
            completion = client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[
                    {
                        "role": "system",
                        "content": (
                            "You are QuantFlow AI — a financial analysis assistant. "
                            "Provide accurate, structured insights about stocks, portfolios, and markets."
                        ),
                    },
                    {"role": "user", "content": user_message},
                ],
                temperature=1,
                max_completion_tokens=1024,
                top_p=1,
                stream=True,
                stop=None
            )

            # Stream chunks as they arrive
            for chunk in completion:
                content = chunk.choices[0].delta.content or ""
                yield content

        except Exception as e:
            yield f"[Error] {str(e)}"

    return Response(generate(), mimetype="text/plain")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
