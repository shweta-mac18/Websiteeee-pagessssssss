const chatWindow = document.getElementById("chatWindow");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Send message function
function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    // User message
    const userMsg = document.createElement("div");
    userMsg.className = "user-message";
    userMsg.textContent = message;
    chatWindow.appendChild(userMsg);

    userInput.value = "";
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // Bot reply (demo)
    setTimeout(() => {
        const botMsg = document.createElement("div");
        botMsg.className = "bot-message";

        // Example responses
        const msgLower = message.toLowerCase();
        if (msgLower.includes("leave")) {
            botMsg.textContent = "📄 You can apply for leave in the Leave section.";
        } else if (msgLower.includes("attendance")) {
            botMsg.textContent = "📊 Your attendance details are available in Attendance.";
        } else if (msgLower.includes("salary")) {
            botMsg.textContent = "💰 Salary details are in the Salary module.";
        } else {
            botMsg.textContent = "🤖 I received your message: " + message;
        }

        chatWindow.appendChild(botMsg);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 600);
}

// Button click
sendBtn.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});
