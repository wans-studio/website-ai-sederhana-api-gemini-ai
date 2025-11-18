const apiKey = "ubah dengan api key kamu";
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

async function getAIResponse(prompt) {
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      }),
    }
  );

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, aku tidak paham 😅";
}

sendBtn.onclick = async () => {
  const userText = userInput.value.trim();
  if (!userText) return;
  
  const userMsg = document.createElement("div");
  userMsg.textContent = "👤 " + userText;
  userMsg.className = "message user";
  chatBox.appendChild(userMsg);
  userInput.value = "";
  
  const botMsg = document.createElement("div");
  botMsg.textContent = "⏳...";
  botMsg.className = "message bot";
  chatBox.appendChild(botMsg);
  
  const reply = await getAIResponse(userText);
  botMsg.textContent = "🤖 " + reply;
  
  chatBox.scrollTop = chatBox.scrollHeight;
};
