/* ==================================
   AADARSH DIAGNOSTIC CENTER
   COMPLETE JAVASCRIPT
================================== */

// WEBSITE YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

  navLinks.classList.toggle("show");

  const isOpen = navLinks.classList.contains("show");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU

document.querySelectorAll("#navLinks a").forEach(function(link) {

  link.addEventListener("click", function() {

    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";

  });

});


// WHATSAPP ENQUIRY FORM

const whatsappForm = document.getElementById("whatsappForm");

whatsappForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name =
    document.getElementById("customerName").value.trim();

  const phone =
    document.getElementById("customerPhone").value.trim();

  const service =
    document.getElementById("customerService").value;

  const message =
    document.getElementById("customerMessage").value.trim();


  // Validate mobile number

  if (!/^[6-9][0-9]{9}$/.test(phone)) {

    alert("Please enter a valid 10 digit mobile number.");

    return;

  }


  if (!name || !service || !message) {

    alert("Please fill all required fields.");

    return;

  }


  const whatsappText =

`NAMASTE AADARSH DIAGNOSTIC CENTER!

New Website Enquiry

Customer Name: ${name}

Mobile Number: ${phone}

Service: ${service}

Message: ${message}

Please contact me regarding this enquiry.

Thank you!`;


  const whatsappURL =
    "https://wa.me/916377462378?text=" +
    encodeURIComponent(whatsappText);


  window.open(whatsappURL, "_blank", "noopener");

});


// CHATBOT ELEMENTS

const chatToggle = document.getElementById("chatToggle");

const chatWindow = document.getElementById("chatWindow");

const closeChat = document.getElementById("closeChat");

const chatBody = document.getElementById("chatBody");

const chatInput = document.getElementById("chatInput");

const sendChat = document.getElementById("sendChat");


// OPEN CHATBOT

chatToggle.addEventListener("click", function() {

  const isOpen = chatWindow.classList.toggle("active");

  chatToggle.setAttribute("aria-expanded", isOpen);

  if (isOpen) {
    chatInput.focus();
  }

});


// CLOSE CHATBOT

closeChat.addEventListener("click", function() {

  chatWindow.classList.remove("active");

  chatToggle.setAttribute("aria-expanded", "false");

});


// CHATBOT ANSWERS

function getBotAnswer(question) {

  const q = question.toLowerCase();


  // TIMINGS

  if (
    q.includes("timing") ||
    q.includes("time") ||
    q.includes("open") ||
    q.includes("hours")
  ) {

    return `Our Center is listed as OPEN 24/7.

Morning: 8 AM - 2 PM
Evening: 2 PM - 8 PM
Night: 8 PM - 8 AM

Please call before visiting to confirm availability.`;

  }


  // HOME COLLECTION

  if (
    q.includes("home") ||
    q.includes("collection") ||
    q.includes("sample")
  ) {

    return `Yes! Home sample collection enquiry is available.

Please call 6377462378 to confirm your location and appointment.`;

  }


  // PACKAGE

  if (
    q.includes("package") ||
    q.includes("2399") ||
    q.includes("price")
  ) {

    return `Our listed health check-up package is ₹2,399/-.

Please contact us to confirm the complete list of included tests.`;

  }


  // REPORT

  if (
    q.includes("report") ||
    q.includes("whatsapp")
  ) {

    return `WhatsApp report assistance is available.

For report-related queries, please contact our center at 6377462378.

Please avoid sharing sensitive medical information in this chatbot.`;

  }


  // LOCATION

  if (
    q.includes("location") ||
    q.includes("address") ||
    q.includes("direction") ||
    q.includes("where")
  ) {

    return `Our address:

A-255, Shastri Nagar,
Jodhpur, Rajasthan.

Use the Get Directions button on our website for Google Maps.`;

  }


  // CONTACT

  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("number")
  ) {

    return `Contact Aadarsh Diagnostic Center:

Phone: 6377462378
Owner: Arvind Bishnoi

We are available for enquiries 24/7.`;

  }


  // OWNER

  if (
    q.includes("owner") ||
    q.includes("arvind")
  ) {

    return `The owner of Aadarsh Diagnostic Center is Arvind Bishnoi.

Contact: 6377462378`;

  }


  // GREETING

  if (
    q.includes("hello") ||
    q.includes("hi") ||
    q.includes("namaste")
  ) {

    return `Namaste! 🙏

Welcome to Aadarsh Diagnostic Center.

How can I help you today?`;

  }


  // DEFAULT ANSWER

  return `Thank you for contacting Aadarsh Diagnostic Center!

For detailed information, please contact our team on WhatsApp.`;

}


// DISPLAY MESSAGE

function addChatMessage(message, className) {

  const messageElement = document.createElement("div");

  messageElement.className = className;

  // Safe text rendering

  messageElement.textContent = message;

  chatBody.appendChild(messageElement);

  chatBody.scrollTop = chatBody.scrollHeight;

}


// WHATSAPP SUPPORT LINK

function addWhatsAppSupport(question) {

  const link = document.createElement("a");

  link.className = "chat-whatsapp";

  link.textContent = "Talk to us on WhatsApp ↗";

  link.href =
    "https://wa.me/916377462378?text=" +
    encodeURIComponent(
      "Namaste Aadarsh Diagnostic Center. My enquiry: " + question
    );

  link.target = "_blank";

  link.rel = "noopener";

  chatBody.appendChild(link);

  chatBody.scrollTop = chatBody.scrollHeight;

}


// SEND CHAT MESSAGE

function sendMessage() {

  const question = chatInput.value.trim();

  if (!question) return;

  if (question.length > 300) {

    alert("Please keep your message under 300 characters.");

    return;

  }

  // Show customer message

  addChatMessage(question, "user-message");

  chatInput.value = "";


  // Generate chatbot answer

  setTimeout(function() {

    const answer = getBotAnswer(question);

    addChatMessage(answer, "bot-message");

    addWhatsAppSupport(question);

  }, 450);

}


// SEND BUTTON

sendChat.addEventListener("click", sendMessage);


// ENTER KEY

chatInput.addEventListener("keydown", function(event) {

  if (event.key === "Enter") {

    event.preventDefault();

    sendMessage();

  }

});


// QUICK QUESTION BUTTONS

document.querySelectorAll(".chat-options button")
.forEach(function(button) {

  button.addEventListener("click", function() {

    const question = button.dataset.question;

    const answer = getBotAnswer(question);

    addChatMessage(button.textContent, "user-message");

    setTimeout(function() {

      addChatMessage(answer, "bot-message");

      addWhatsAppSupport(question);

    }, 350);

  });

});