from flask import Flask, request, jsonify, Response
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv
import yfinance as yf
import os

# Load environment variables from .env
load_dotenv()

app = Flask(__name__)
CORS(app)

# ✅ Initialize client (automatically loads GROQ_API_KEY from env)
client = Groq()


# ==========================================
# QuantFlow AI Chat Routes
# ==========================================

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "")

    if not user_message.strip():
        return jsonify({"error": "Empty message"}), 400

    def generate():
        try:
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

            for chunk in completion:
                content = chunk.choices[0].delta.content or ""
                yield content

        except Exception as e:
            yield f"[Error] {str(e)}"

    return Response(generate(), mimetype="text/plain")


# ==========================================
# NSE Allocator Routes (Stock Data & Allocation)
# ==========================================

@app.route("/price")
def get_price():
    """Get live stock price from NSE via yfinance."""
    symbol = request.args.get("symbol")
    if not symbol:
        return jsonify({"error": "No symbol provided"}), 400

    try:
        ticker = yf.Ticker(symbol + ".NS")
        hist = ticker.history(period="1d")
        if hist.empty:
            return jsonify({"error": f"No data found for {symbol}"}), 404

        price = round(float(hist["Close"].iloc[-1]), 2)
        return jsonify({"symbol": symbol, "price": price})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/universe")
def get_universe():
    """Get NSE stock universe for the allocator."""
    stocks = [
        {"symbol": "RELIANCE", "name": "Reliance Industries Ltd"},
        {"symbol": "TCS", "name": "Tata Consultancy Services Ltd"},
        {"symbol": "INFY", "name": "Infosys Ltd"},
        {"symbol": "HDFCBANK", "name": "HDFC Bank Ltd"},
        {"symbol": "ICICIBANK", "name": "ICICI Bank Ltd"},
        {"symbol": "SBIN", "name": "State Bank of India"},
        {"symbol": "LT", "name": "Larsen & Toubro Ltd"},
        {"symbol": "BHARTIARTL", "name": "Bharti Airtel Ltd"},
        {"symbol": "HINDUNILVR", "name": "Hindustan Unilever Ltd"},
        {"symbol": "BAJFINANCE", "name": "Bajaj Finance Ltd"},
        {"symbol": "KOTAKBANK", "name": "Kotak Mahindra Bank Ltd"},
        {"symbol": "MARUTI", "name": "Maruti Suzuki India Ltd"},
        {"symbol": "ASIANPAINT", "name": "Asian Paints Ltd"},
        {"symbol": "ITC", "name": "ITC Ltd"},
        {"symbol": "WIPRO", "name": "Wipro Ltd"},
        {"symbol": "SUNPHARMA", "name": "Sun Pharmaceutical Industries Ltd"},
        {"symbol": "ULTRACEMCO", "name": "UltraTech Cement Ltd"},
        {"symbol": "POWERGRID", "name": "Power Grid Corporation of India Ltd"},
        {"symbol": "TITAN", "name": "Titan Company Ltd"},
        {"symbol": "ADANIENT", "name": "Adani Enterprises Ltd"}
    ]
    return jsonify(stocks)


@app.route("/history")
def get_history():
    """Get 5-year historical price data for a stock."""
    symbol = request.args.get("symbol")
    if not symbol:
        return jsonify({"error": "No symbol provided"}), 400

    try:
        ticker = yf.Ticker(symbol + ".NS")
        hist = ticker.history(period="5y")
        if hist.empty:
            return jsonify({"error": f"No data found for {symbol}"}), 404

        start_price = float(hist["Close"].iloc[0])
        end_price = float(hist["Close"].iloc[-1])
        growth_pct = round(((end_price - start_price) / start_price) * 100, 2)

        data = {
            "symbol": symbol,
            "dates": hist.index.strftime("%Y-%m-%d").tolist(),
            "prices": hist["Close"].round(2).tolist(),
            "growth_pct": growth_pct
        }
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ==========================================
# Root Route
# ==========================================

@app.route("/")
def home():
    return jsonify({
        "message": "QuantFlow Backend is running",
        "routes": {
            "/api/chat": "QuantFlow AI chat (POST)",
            "/price?symbol=RELIANCE": "Get live price of a stock",
            "/universe": "List NSE stocks for allocator",
            "/history?symbol=RELIANCE": "Get 5-year stock performance data"
        }
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
