import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("SARVAM_API_KEY")

URL = "https://api.sarvam.ai/v2/chat/completions"


def ask_coach(question):

    if not API_KEY:
        raise ValueError("Sarvam API key is missing.")

    headers = {
        "api-subscription-key": API_KEY,
        "Content-Type": "application/json"
    }

    data = {
        "model": "sarvam-105b-conversations",
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are BeatFit Coach, an encouraging "
                    "fitness and nutrition assistant built "
                    "for India. Give practical, affordable "
                    "and safe suggestions. Respond in the "
                    "user's preferred language. Respect "
                    "dietary preferences and fitness levels. "
                    "Do not diagnose medical conditions "
                    "or recommend extreme diets."
                )
            },
            {
                "role": "user",
                "content": question
            }
        ],
        "temperature": 0.6,
        "max_tokens": 800
    }

    response = requests.post(
        URL,
        headers=headers,
        json=data,
        timeout=60
    )

    response.raise_for_status()

    result = response.json()

    return result["choices"][0]["message"]["content"]


if __name__ == "__main__":
    question = input("Ask BeatFit Coach: ")

    try:
        answer = ask_coach(question)
        print("\nBeatFit Coach:\n")
        print(answer)

    except requests.exceptions.HTTPError as error:
        print("API error:", error.response.status_code)

    except Exception as error:
        print("Error:", error)
