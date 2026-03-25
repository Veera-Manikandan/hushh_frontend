document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const sendEmail = document.getElementById("sendEmail").value;

  try {
    const response = await fetch("https://hushh-backend-2.onrender.com/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        name,
        email,
        password,
        sendEmail,
      }),
    });

    const data = await response.json();

    if (data.token) {
      // ✅ Store token
      localStorage.setItem("token", data.token);

      document.getElementById("message").innerText = "Registered & Logged in";

      // redirect
      window.location.href = "/login.html";
    } else {
      document.getElementById("message").innerText = data.message;
    }

  } catch (error) {
    document.getElementById("message").innerText = "Error registering";
  }
});