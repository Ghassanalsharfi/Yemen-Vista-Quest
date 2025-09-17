 function showToast(text, playSound = false) {
        const x = document.getElementById("toast");
        const sound = document.getElementById("toast-sound");
        x.innerHTML = text;
        x.className = "show";
        
        if (playSound) {
          sound.currentTime = 0;
          sound.play();
        }
        
        setTimeout(() => x.classList.remove("show"), 3000);
      }

      document.getElementById("login-form").addEventListener("submit", function(e) {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        
        if (email === "" || password === "") {
          showToast("⚠️ Please fill all required fields");
        } else {
          showToast("✅ Login successful!", true);
        
        }
      });
  