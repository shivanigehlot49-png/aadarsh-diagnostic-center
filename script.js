document.addEventListener("DOMContentLoaded", function () {

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuToggle.innerHTML = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.innerHTML = "☰";
      });
    });
  }


  // WHATSAPP ENQUIRY FORM
  const whatsappForm = document.getElementById("whatsappForm");

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("customerName").value.trim();
      const phone = document.getElementById("customerPhone").value.trim();
      const service = document.getElementById("customerService").value;
      const message = document.getElementById("customerMessage").value.trim();

      if (!name || !phone || !service || !message) {
        alert("Please fill all the fields.");
        return;
      }

      if (!/^[6-9][0-9]{9}$/.test(phone)) {
        alert("Please enter a valid 10 digit mobile number.");
        return;
      }

      const whatsappMessage =
        "Namaste Aadarsh Diagnostic Center!\n\n" +
        "New Customer Enquiry\n\n" +
        "Name: " + name + "\n" +
        "Mobile: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Message: " + message + "\n\n" +
        "Website Enquiry";

      const whatsappURL =
        "https://wa.me/916377462378?text=" +
        encodeURIComponent(whatsappMessage);

      window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
  }


  // CHATBOT ELEMENTS
  const chatToggle = document.getElementById("chatToggle");
  const chatWindow = document.getElementById("chatWindow");
  const closeChat = document.getElementById("closeChat");
  const chatBody = document.getElementById("chatBody");
  const chatInput = document.getElementById("chatInput");
  const sendChat = document.getElementById("sendChat");


  // OPEN CHAT
  function openChat() {
    if (!chatWindow) return;

    chatWindow.classList.add("active");

    if (chatToggle) {
      chatToggle.setAttribute("aria-expanded", "true");
    }
  }


  // CLOSE CHAT
  function hideChat() {
    if (!chatWindow) return;

    chatWindow.classList.remove("active");

    if (chatToggle) {
      chatToggle.setAttribute("aria-expanded", "false");
    }
  }


  if (chatToggle) {
    chatToggle.addEventListener("click", function () {
      if (chatWindow.classList.contains("active")) {
        hideChat();
      } else {
        openChat();
      }
    });
  }

  if (closeChat) {
    closeChat.addEventListener("click", hideChat);
  }


  // CHATBOT MESSAGES
  function addMessage(message, sender, isHTML) {
    if (!chatBody) return;

    const messageDiv = document.createElement("div");

    messageDiv.className =
      sender === "user" ? "user-message" : "bot-message";

    if (isHTML) {
      messageDiv.innerHTML = message;
    } else {
      messageDiv.textContent = message;
    }

    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }


  // UPDATED BUSINESS ADDRESS
  const businessAddress =
    "A-Sector, A-255,  Shastri Nagar, Jodhpur, Rajasthan - 342003.";

  const mapsURL =
    "https://maps.app.goo.gl/9BzMVuEbCuMZqWVw7";


  // CHATBOT ANSWERS
  function getBotReply(question) {
    const q = question.toLowerCase();

    if (
      q.includes("hello") ||
      q.includes("hi") ||
      q.includes("namaste") ||
      q.includes("नमस्ते")
    ) {
      return "Namaste! 🙏 Aadarsh Diagnostic Center mein aapka swagat hai. Aapko kis service ki jankari chahiye?";
    }

    if (
      q.includes("timing") ||
      q.includes("time") ||
      q.includes("open") ||
      q.includes("hour")
    ) {
      return "Hamari center ki availability 24×7 hai. Shifts: Morning 8 AM–2 PM, Evening 2 PM–8 PM aur Night 8 PM–8 AM. Visit se pehle call kar lein.";
    }

    if (
      q.includes("home") ||
      q.includes("collection") ||
      q.includes("sample")
    ) {
      return "Home Sample Collection ke liye appointment enquiry karein. WhatsApp par apna naam, address aur contact number bhejein: https://wa.me/916377462378";
    }

    if (
      q.includes("package") ||
      q.includes("2399") ||
      q.includes("health check")
    ) {
      return "Hamare website par Health Check-up Package ₹2,399 mein listed hai. Ismein kaun se tests included hain, please center se confirm karein. Call: 6377462378";
    }

    if (
      q.includes("report") ||
      q.includes("whatsapp report")
    ) {
      return "WhatsApp Report Assistance ke liye hamare number 6377462378 par contact karein.";
    }

    if (
  q.includes("location") ||
  q.includes("address") ||
  q.includes("kahan") ||
  q.includes("पता")
) {
  return `📍 Aadharsh Diagnostic Centre

A-255, Shastri Nagar,
Jodhpur, Rajasthan.

Google Maps Location:
<a href="https://maps.app.goo.gl/e9tcJ8San7TUBpf58"
target="_blank" rel="noopener noreferrer">
Get Directions
</a>`;
}

    if (
      q.includes("contact") ||
      q.includes("phone") ||
      q.includes("number") ||
      q.includes("call")
    ) {
      return "Contact: 6377462378. Owner: Arvind Bishnoi. Email: aadarshdiagnostic@gmail.com";
    }

    if (
      q.includes("email") ||
      q.includes("mail")
    ) {
      return "Hamari email ID hai: aadarshdiagnostic@gmail.com";
    }

    if (
      q.includes("test") ||
      q.includes("price") ||
      q.includes("rate")
    ) {
      return "Available diagnostic tests aur prices ki jankari ke liye humein call karein: 6377462378.";
    }

    if (
      q.includes("thank") ||
      q.includes("thanks")
    ) {
      return "Aapka swagat hai! 😊 Aapki sehat hamari priority hai.";
    }

    return "Maaf kijiye, main aapka sawal samajh nahi paya. Kripya timing, home collection, package, reports, location ya contact ke baare mein poochhein. Aap humein WhatsApp par bhi contact kar sakte hain: 6377462378.";
  }


  // SEND CHAT MESSAGE
  function sendMessage() {
    if (!chatInput || !chatBody) return;

    const message = chatInput.value.trim();

    if (!message) return;

    openChat();
    addMessage(message, "user");
    chatInput.value = "";

    setTimeout(function () {
      const reply = getBotReply(message);
      addMessage(reply, "bot", true);
    }, 400);
  }


  if (sendChat) {
    sendChat.addEventListener("click", sendMessage);
  }

  if (chatInput) {
    chatInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
      }
    });
  }


  // QUICK CHATBOT BUTTONS
  if (chatBody) {
    chatBody.querySelectorAll("[data-question]").forEach(function (button) {
      button.addEventListener("click", function () {
        const question = button.getAttribute("data-question");
        const reply = getBotReply(question);

        openChat();
        addMessage(button.textContent.trim(), "user");

        setTimeout(function () {
          addMessage(reply, "bot", true);
        }, 300);
      });
    });
  }


  // AUTOMATIC COPYRIGHT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});