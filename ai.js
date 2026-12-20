const chatForm = document.querySelector("#chatForm");
const userInput = document.querySelector("#userInput");
const messagesContainer = document.querySelector("#messages");
const welcome = document.querySelector("#welcome");
const sendButton = document.querySelector("#sendButton");
const newChatButton = document.querySelector("#newChat");

let currentMode = "general";
let conversation = [];
let busy = false;

const SYSTEM_LABEL = "VEXORA AI";

function addMessage(role, content) {
  welcome.hidden = true;

  const message = document.createElement("div");
  message.className = `message ${role}`;

  const icon = document.createElement("div");
  icon.className = "message-icon";
  icon.textContent = role === "assistant" ? "VX" : "YOU";

  const bubble = document.createElement("div");
  bubble.className = "message-content";
  bubble.textContent = content;

  if (role === "user") {
    message.appendChild(bubble);
  } else {
    message.append(icon, bubble);
  }

  messagesContainer.appendChild(message);

  document.querySelector("#chatArea").scrollTop =
    document.querySelector("#chatArea").scrollHeight;

  return message;
}

function setLoading(state) {
  busy = state;
  sendButton.disabled = state;
  userInput.disabled = state;

  if (state) {
    const loading = document.createElement("div");
    loading.id = "loadingMessage";
    loading.className = "typing";
    loading.textContent = "VEXORA AI IS THINKING...";
    messagesContainer.appendChild(loading);
  } else {
    document.querySelector("#loadingMessage")?.remove();
  }
}

function setMode(mode) {
  if (!["general", "gaming"].includes(mode)) return;

  currentMode = mode;

  document.querySelectorAll(".mode-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.mode === mode
    );
  });
}

document.querySelectorAll(".mode-button").forEach(button => {
  button.addEventListener("click", () => {
    setMode(button.dataset.mode);
  });
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    userInput.value = button.dataset.prompt;
    chatForm.requestSubmit();
  });
});

function resetChat() {
  conversation = [];
  messagesContainer.replaceChildren();
  welcome.hidden = false;
  userInput.value = "";
  userInput.focus();
}

newChatButton.addEventListener("click", resetChat);

userInput.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.requestSubmit();
  }
});

userInput.addEventListener("input", () => {
  userInput.style.height = "auto";
  userInput.style.height =
    Math.min(userInput.scrollHeight, 150) + "px";
});

chatForm.addEventListener("submit", async event => {
  event.preventDefault();

  const text = userInput.value.trim();

  if (!text || busy) return;

  userInput.value = "";
  userInput.style.height = "auto";

  conversation.push({
    role: "user",
    content: text
  });

  addMessage("user", text);
  setLoading(true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        mode: currentMode,
        messages: conversation.slice(-12)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed.");
    }

    if (!data.reply) {
      throw new Error("The AI returned an empty response.");
    }

    conversation.push({
      role: "assistant",
      content: data.reply
    });

    addMessage("assistant", data.reply);

  } catch (error) {
    addMessage(
      "assistant",
      "I couldn't connect right now. Please try again.\n\n" +
      error.message
    );
  } finally {
    setLoading(false);
    userInput.disabled = false;
    userInput.focus();
  }
});
