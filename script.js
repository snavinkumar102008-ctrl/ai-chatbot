const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const clearChat = document.getElementById("clearChat");
const suggestions = document.querySelectorAll(".suggestion");

const storageKey = "novaChat";
let history = JSON.parse(localStorage.getItem(storageKey) || "[]");
let replyTimer;

// Save Chat History
function saveHistory() {
    localStorage.setItem(storageKey, JSON.stringify(history));
}

// Display Message
function addMessage(text, sender, save = true) {
    const message = document.createElement("div");

    message.classList.add("message", sender);
    message.textContent = text;

    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;

    if (save) {
        history.push({ text, sender });
        saveHistory();
    }
}

// Load Previous Messages
history.forEach(item => {
    addMessage(item.text, item.sender, false);
});

// Chatbot Responses
function getResponse(input) {
    const text = input.toLowerCase().trim();

    if (/\b(hello|hi|hey)\b/.test(text)) {
        return "Hello! Welcome to Nova AI. How can I help you?";
    }

    if (text.includes("how are you")) {
        return "I'm working perfectly! How are you?";
    }

    if (text.includes("your name")) {
        return "My name is Nova AI, a rule-based digital assistant.";
    }

    if (text.includes("what is ai")) {
        return "Artificial Intelligence is a technology that enables machines to perform tasks that normally require human intelligence.";
    }

    if (text.includes("machine learning")) {
        return "Machine Learning is a branch of AI that allows computers to learn patterns from data.";
    }

    if (text.includes("python")) {
        return "Python is a popular programming language used in AI, data science and web development.";
    }

    if (text.includes("java")) {
        return "Java is an object-oriented programming language used to build applications.";
    }

    if (text.includes("html")) {
        return "HTML is used to create the structure of web pages.";
    }

    if (text.includes("css")) {
        return "CSS is used to style and design websites.";
    }

    if (text.includes("joke")) {
        return "Why do programmers prefer dark mode? Because light attracts bugs! 😂";
    }

    if (text.includes("time")) {
        return "Current time: " + new Date().toLocaleTimeString();
    }

    if (text.includes("date")) {
        return "Today's date: " + new Date().toLocaleDateString();
    }

    if (text.includes("thank")) {
        return "You're welcome! Happy to help.";
    }

    if (text.includes("bye")) {
        return "Goodbye! Have a wonderful day.";
    }

    return "Sorry, I don't understand that question yet. Try asking about AI, Python, Java, HTML or CSS.";
}

// Send Message
function sendMessage(text) {
    if (!text.trim() || replyTimer) return;

    addMessage(text, "user");
    userInput.value = "";

    const typing = document.createElement("div");

    typing.className = "message bot typing";
    typing.textContent = "Nova AI is typing...";

    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;

    replyTimer = setTimeout(() => {
        typing.remove();

        const response = getResponse(text);

        addMessage(response, "bot");
        replyTimer = null;
    }, 1000);
}

// Form Submission
chatForm.addEventListener("submit", function(event) {
    event.preventDefault();
    sendMessage(userInput.value);
});

// Suggestion Buttons
suggestions.forEach(button => {
    button.addEventListener("click", function() {
        sendMessage(button.textContent);
    });
});

// Clear Chat
clearChat.addEventListener("click", function() {
    if (confirm("Do you want to clear the chat history?")) {
        clearTimeout(replyTimer);
        replyTimer = null;

        history = [];
        localStorage.removeItem(storageKey);

        chatBox.innerHTML = "";

        addMessage(
            "Hello! I'm Nova AI. How can I help you today?",
            "bot",
            false
        );
    }
});
