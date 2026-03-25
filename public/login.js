document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("https://hushh-backend-2.onrender.com/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (data.token) {
      // ✅ store JWT
      localStorage.setItem("token", data.token);

      document.getElementById("message").innerText = "Login successful";

      // redirect to dashboard
      window.location.href = "/dashboard.html";
    } else {
      document.getElementById("message").innerText = data.message;
    }

  } catch (error) {
    document.getElementById("message").innerText = "Login failed";
  }
});