const username = localStorage.getItem("username");
const room = localStorage.getItem("room");
const db = window.db;

document.getElementById("username").innerText = username;

const chatBox = document.getElementById("chat-box");

// LOAD
async function loadMessages() {
  let { data } = await db
    .from("messages")
    .select("*")
    .eq("room", room)
    .order("id");

  chatBox.innerHTML = "";
  data.forEach(addMessage);
}

// SEND
async function sendMessage() {
  let input = document.getElementById("message");
  let msg = input.value.trim();

  if (!msg) return;

  await db.from("messages").insert([
    {
      text: msg,            // ✅ user message
      user: username,       // ✅ dynamic user
      room: room,           // ✅ correct room
      seen: false
    }
  ]);

  input.value = "";
}
// SEEN
async function markSeen() {
  await db
    .from("messages")
    .update({ seen: true })
    .eq("room", room)
    .neq("user", username);
}

// DISPLAY
function addMessage(msg) {
  let div = document.createElement("div");

  let text = msg.text;
  if (msg.user === username) {
    text += msg.seen ? " 💙💙" : " ✔";
  }

  div.innerText = text;
  div.className = msg.user === username ? "me" : "her";

  chatBox.appendChild(div);
}

// REALTIME
db.channel("chat-" + room)
  .on("postgres_changes", { event: "*", table: "messages" }, () => {
    loadMessages();
    markSeen();
  })
  .subscribe();

loadMessages();
markSeen();

// NAV
function goMusic() {
  window.location.href = "music.html";
}

// EXPORT
function exportChat() {
  let blob = new Blob([chatBox.innerText], { type: "text/plain" });
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "chat.txt";
  a.click();
}