// BEATFIT AI - JAVASCRIPT

let isSending = false;


// START YOUR JOURNEY BUTTON

function startJourney() {

    document.getElementById("message").textContent =
        "Welcome to BeatFit AI! Your journey starts here.";

    document.getElementById("coach").scrollIntoView({
        behavior: "smooth"
    });

}


// ADD CHAT MESSAGES

function addMessage(message, className) {

    const chatBox = document.getElementById("chat-box");

    const messageBox = document.createElement("div");

    messageBox.className = className;
    messageBox.textContent = message;

    chatBox.appendChild(messageBox);

    chatBox.scrollTop = chatBox.scrollHeight;

    return messageBox;

}


// SEND QUESTION TO SARVAM AI

async function sendQuestion() {

    const input = document.getElementById("question");
    const button = document.getElementById("send-button");

    const question = input.value.trim();

    // Prevent empty questions and duplicate requests

    if (question === "" || isSending) {
        return;
    }

    isSending = true;

    // Display the user's question

    addMessage(question, "user-message");

    input.value = "";

    button.disabled = true;
    button.textContent = "Wait...";

    // Display loading message

    const loading = addMessage(
        "BeatFit Coach is thinking...",
        "ai-message"
    );

    try {

        // Send question to Flask backend

        const response = await fetch("/api/coach", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question
            })

        });

        const data = await response.json();

        // Display AI response

        if (response.ok) {

            loading.textContent = data.answer;

        } else {

            loading.textContent =
                data.error || "Something went wrong.";

        }

    } catch (error) {

        loading.textContent =
            "Unable to connect. Please try again.";

        console.error("Connection error:", error);

    } finally {

        // Reset the send button

        button.disabled = false;
        button.textContent = "Send";

        isSending = false;

        const chatBox = document.getElementById("chat-box");

        chatBox.scrollTop = chatBox.scrollHeight;

        input.focus();

    }

}


// QUICK QUESTION BUTTONS

function quickAsk(question) {

    if (isSending) {
        return;
    }

    document.getElementById("question").value = question;

    sendQuestion();

}


// SEND MESSAGE USING ENTER KEY

document.getElementById("question").addEventListener(

    "keydown",

    function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            sendQuestion();

        }

    }

);

