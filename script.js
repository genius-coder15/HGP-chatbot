const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");

function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

const rules = [
  { match: ["hello", "hi", "hey"], reply: "Hey! I'm the HGP Help Bot. Ask me about hours, location, or programs." },
  { match: ["hours", "open"], reply: "We're open Mon--Fri, 9am--5pm." },
  { match: ["location", "where"], reply: "We're located at our community site (ask your facilitator for the address)." },
  { match: ["program", "classes"], reply: "We teach leadership + tech skills. Ask: 'What do we learn in BI?'" },
  { match: ["AAI", "Applied Artificial Intelligence"], reply: "AAIis using data to make better decisions. Want a quick example?" },
  { match: ["joke"], reply: "I have a joke for you! My exsistence is a joke! Haha!" },
  { match: ["random"], reply: "Here's a random fact: The shortest war in history was between Britain and Zanzibar on August 27, 1896. Zanzibar surrendered after just 38 minutes!" },
  { match: ["rainbow"], reply: "Here's a rainbow for you! 🌈", tag: "rainbow" }
];

function getReply(text) {
  const t = text.toLowerCase();
  for (const r of rules) {
    if (r.match.some(word => t.includes(word))) return r.reply;
  }
  return "I'm not sure yet --- teach me a new rule!";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  //add and if statement that adds a rainbow tag if the message is "rainbow"

  if (text.trim().toLowerCase() === "rainbow") {
    addMsg(text, "user");
    addMsg(getReply(text), "bot");
    chat.lastChild.classList.add("rainbow"); // Add rainbow tag/class to bot reply
    input.value = "";
    return;
  }

  addMsg(text, "user");
  addMsg(getReply(text), "bot");
  input.value = "";
});

