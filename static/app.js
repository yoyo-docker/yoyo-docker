const chatForm = document.querySelector("#chatForm");
const messageInput = document.querySelector("#messageInput");
const chat = document.querySelector("#chat");
const sendButton = document.querySelector("#sendButton");
const intro = document.querySelector("#intro");

// Keep conversation continuity during this browser session.
let previousInteractionId = null;

function appendMessage(text, role, extraClass = "") {
    const element = document.createElement("div");
    element.className = `message ${role} ${extraClass}`.trim();
    // textContent prevents untrusted response text from being interpreted as HTML.
    element.textContent = text;
    chat.appendChild(element);
    element.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return element;
}

async function sendMessage(message) {
    if (!message.trim() || sendButton.disabled) return;

    intro.hidden = true;
    appendMessage(message, "user");

    messageInput.value = "";
    messageInput.style.height = "auto";
    sendButton.disabled = true;
    sendButton.textContent = "…";

    const pending = appendMessage("Thinking…", "assistant", "pending");

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message,
                previous_interaction_id: previousInteractionId
            })
        });

        const data = await response.json();
        pending.remove();

        if (!response.ok) {
            appendMessage(data.error || "Something went wrong. Please try again.", "assistant", "error");
            return;
        }

        previousInteractionId = data.interaction_id || previousInteractionId;
        appendMessage(data.reply || "The AI returned an empty response.", "assistant");
    } catch (error) {
        pending.remove();
        appendMessage("Could not connect to the server. Make sure the app is running and try again.", "assistant", "error");
    } finally {
        sendButton.disabled = false;
        sendButton.textContent = "↑";
        messageInput.focus();
    }
}

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(messageInput.value);
});

messageInput.addEventListener("input", () => {
    messageInput.style.height = "auto";
    messageInput.style.height = `${Math.min(messageInput.scrollHeight, 180)}px`;
});

messageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        chatForm.requestSubmit();
    }
});

document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
        messageInput.value = button.dataset.prompt;
        messageInput.focus();
        messageInput.style.height = "auto";
        messageInput.style.height = `${Math.min(messageInput.scrollHeight, 180)}px`;
    });
});
