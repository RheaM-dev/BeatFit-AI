from flask import Flask, render_template, request, jsonify
from modules.coach import ask_coach

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/coach", methods=["POST"])
def coach():
    data = request.get_json(silent=True) or {}
    question = data.get("question", "")

    if not isinstance(question, str) or not question.strip():
        return jsonify({"error": "Please enter a question."}), 400

    if len(question) > 2000:
        return jsonify({"error": "Your question is too long."}), 400

    try:
        answer = ask_coach(question)
        return jsonify({"answer": answer})

    except Exception:
        return jsonify({
            "error": "BeatFit Coach is temporarily unavailable."
        }), 502


if __name__ == "__main__":
    app.run(debug=True)
