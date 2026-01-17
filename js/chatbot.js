const chatbot = document.getElementById("chatbot");
const toggleBtn = document.getElementById("chatbot-toggle");
const messages = document.getElementById("chatbot-messages");

toggleBtn.onclick = () => {
  chatbot.style.display = chatbot.style.display === "flex" ? "none" : "flex";
};

function sendMessage() {
  const input = document.getElementById("user-input");
  const userText = input.value.trim();

  if (!userText) return;

  addMessage("You", userText);
  input.value = "";

  setTimeout(() => {
    botReply(userText);
  }, 500);
}

function addMessage(sender, text) {
  const msg = document.createElement("div");
  msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function botReply(text) {
  let reply = "Sorry, I didn't understand that.";

  if (text.toLowerCase().includes("hello")) {
    reply = "Hello 👋 How can I help you?";
  } else if (text.toLowerCase().includes("join")) {
    reply = "You can join us from the Join Us page!";
  } else if (text.toLowerCase().includes("events")) {
    reply = "Check out our Events page for upcoming activities.";
  }

  addMessage("Bot", reply);
}
const inputField = document.getElementById("user-input");

/* Send message when ENTER is pressed */
inputField.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault(); // prevent new line
    sendMessage();
  }
});
