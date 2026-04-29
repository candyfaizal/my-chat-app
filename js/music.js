const db = window.db;
const room = localStorage.getItem("room");

let player;

function getVideoId(url) {
  let reg = /(?:youtube\.com\/.*v=|youtu\.be\/)([^&]+)/;
  let match = url.match(reg);
  return match ? match[1] : null;
}

async function playSong() {
  let url = document.getElementById("songUrl").value;
  let videoId = getVideoId(url);

  if (!videoId) return alert("Invalid link");

  await db.from("music").insert([
    { room: room, url: videoId }
  ]);
}

function onYouTubeIframeAPIReady() {
  player = new YT.Player("player", {
    height: "200",
    width: "100%"
  });
}

db.channel("music-" + room)
  .on("postgres_changes", { event: "INSERT", table: "music" }, payload => {
    if (player) player.loadVideoById(payload.new.url);
  })
  .subscribe();

function backChat() {
  window.location.href = "chat.html";
}