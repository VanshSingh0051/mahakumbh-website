// chatbot.js
document.addEventListener("DOMContentLoaded", function () {
  const chatbotButton = document.createElement("div");
  chatbotButton.id = "chatbot-btn";
  chatbotButton.innerHTML = '<img src="images/chatbot-icon.png" alt="Chatbot" class="chatbot-icon">';

  document.body.appendChild(chatbotButton);

  const chatbotBox = document.createElement("div");
  chatbotBox.id = "chatbot-box";
  chatbotBox.innerHTML = `
    <div class="chat-header">Mahakumbh Chatbot ✨
      <span id="close-chat">×</span>
    </div>
    <div class="chat-body" id="chat-body">
      <div class="bot-msg">🙏 Namaste! How can I help you about Mahakumbh 2025?</div>
    </div>
    <div class="chat-input">
      <input type="text" id="user-input" placeholder="Ask something..."/>
      <button id="send-btn">Send</button>
    </div>
  `;
  document.body.appendChild(chatbotBox);

  const btn = document.getElementById("chatbot-btn");
  const box = document.getElementById("chatbot-box");
  const send = document.getElementById("send-btn");
  const input = document.getElementById("user-input");
  const close = document.getElementById("close-chat");

  btn.onclick = () => box.style.display = "block";
  close.onclick = () => box.style.display = "none";

  send.onclick = () => {
    const msg = input.value.trim();
    if (msg === "") return;
    addMessage(msg, "user");
    input.value = "";
    setTimeout(() => {
      const reply = getBotReply(msg);
      addMessage(reply, "bot");
    }, 500);
  };

  function addMessage(text, sender) {
    const chatBody = document.getElementById("chat-body");
    const msgDiv = document.createElement("div");
    msgDiv.className = sender === "user" ? "user-msg" : "bot-msg";
    msgDiv.textContent = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function getBotReply(msg) {
    msg = msg.toLowerCase();
    if (msg.includes("hello") || msg.includes("hi")) return "Namaste 🙏! Welcome to Mahakumbh 2025.";
    if (msg.includes("event")) return "Main events start from 13th Jan 2025 and end on 26th Feb 2025 at Prayagraj.";
    if (msg.includes("place") || msg.includes("location")) return "The grand Mahakumbh is held at the holy Sangam, Prayagraj.";
    if (msg.includes("stay") || msg.includes("hotel")) return "You can find accommodation near Triveni Sangam or Civil Lines area.";
    if (msg.includes("travel")) return "You can reach Prayagraj by train, bus, or flight. Check the Travel & Stay page.";
    if (msg.includes("thank")) return "You’re most welcome! 😊";
    return "I'm still learning. Please visit the official site or our contact page for more info.";
  }
});
