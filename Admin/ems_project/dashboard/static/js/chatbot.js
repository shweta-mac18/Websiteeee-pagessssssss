const chatWindow = document.getElementById("chatWindow");
const userInput = document.getElementById("userInput");

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // User message
    const userMsg = document.createElement("div");
    userMsg.className = "user-message";
    userMsg.textContent = message;
    chatWindow.appendChild(userMsg);

    userInput.value = "";

    // Auto bot reply (demo)
    setTimeout(() => {
        const botMsg = document.createElement("div");
        botMsg.className = "bot-message";
        botMsg.textContent = "🤖 I received your message: " + message;
        chatWindow.appendChild(botMsg);

        chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 600);
}
