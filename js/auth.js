function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const room = document.getElementById("room").value.trim();

  // 🔐 USER LIST (add/edit here)
  const users = {
    faizal: "1234",
    sam: "1111",
    brother: "2222",
    sister: "3333" // 👈 NEW USER
  };

  if (!username || !password || !room) {
    alert("Fill all fields ❗");
    return;
  }

  if (users[username] !== password) {
    alert("Wrong username or password ❌");
    return;
  }

  // ✅ save
  localStorage.setItem("username", username);
  localStorage.setItem("room", room);

  window.location.href = "chat.html";
}