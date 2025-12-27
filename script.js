const terminalText = document.getElementById("terminal-text");
const introSection = document.getElementById("intro");

const lines = [
  "Initializing security modules...",
  "Loading exploit framework...",
  "Scanning for vulnerabilities...",
  "Access granted ✔",
  "Welcome, Pranit Dhamale",
];

let line = 0;
let char = 0;

function typeEffect() {
  if (line < lines.length) {
    if (char < lines[line].length) {
      terminalText.textContent += lines[line][char];
      char++;
      setTimeout(typeEffect, 40);
    } else {
      terminalText.textContent += "\n";
      char = 0;
      line++;
      setTimeout(typeEffect, 500);
    }
  } 
  else {
    // ✅ ANIMATION FINISHED
    setTimeout(() => {
      introSection.scrollIntoView({
        behavior: "smooth"
      });
    }, 1000);
  }
}

typeEffect();


const form = document.getElementById("contactForm");
const statusBox = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusBox.textContent = "";
  const messages = [
    "Establishing secure channel...",
    "Encrypting payload...",
    "Sending data...",
    "Message sent successfully ✔",
  ];

  let i = 0;

  function formHackEffect() {
    if (i < messages.length) {
      statusBox.textContent += messages[i] + "\n";
      i++;
      setTimeout(formHackEffect, 600);
    }
  }

  formHackEffect();
  form.reset();
});
