
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const clearBtn = document.getElementById("clear-btn");

// Stores conversation history in browser memory
let conversationHistory = [];

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message", sender);

    // textContent prevents HTML injection
    message.textContent = text;

    chatBox.appendChild(message);

    chatBox.scrollTop = chatBox.scrollHeight;

    return message;
}

async function sendMessage() {

    const message = userInput.value.trim();

    if (!message) return;

    addMessage(message, "user");

    userInput.value = "";
    sendBtn.disabled = true;

    const loadingMessage = addMessage("Thinking...", "bot");

    try {

        const response = await fetch("/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                history: conversationHistory
            })
        });

        const data = await response.json();

        loadingMessage.remove();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        addMessage(data.reply, "bot");

        // Save both sides of the conversation
        conversationHistory.push({
            role: "user",
            content: message
        });

        conversationHistory.push({
            role: "assistant",
            content: data.reply
        });

    } catch (error) {

        loadingMessage.textContent = error.message;

    } finally {

        sendBtn.disabled = false;
        userInput.focus();

    }
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }

});

clearBtn.addEventListener("click", function() {

    conversationHistory = [];

    chatBox.innerHTML = "";

    addMessage("Chat cleared! What would you like to discuss?", "bot");

});
