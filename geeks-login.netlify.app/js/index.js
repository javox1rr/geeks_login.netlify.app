const BOT_TOKEN = "7992408066:AAFidFe4cwaB7xNCCIhEcYUiA_M6GNLWg3g"; //TOKEN
const CHAT_ID = "-1002856938356"; //CHAD ID
const main = document.querySelector("main");
const form = document.getElementById("kursForm");
const kursSelect = document.getElementById("kursSelect");
const ageInput = document.getElementById("ageInput");
const phoneInput = document.getElementById("phoneInput");
const formCheckedDiv = document.querySelector(".FormChecked");

// FORMS
phoneInput.addEventListener("keydown", (e) => {
  const allowedKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
  if (!allowedKeys.includes(e.key) && (e.key < "0" || e.key > "9")) {
    e.preventDefault();
  }
});

phoneInput.addEventListener("focus", () => {
  if (!phoneInput.value) {
    phoneInput.value = "+998-";
    setCaretPosition(phoneInput, phoneInput.value.length);
  }
});

phoneInput.addEventListener("input", function () {
  let input = phoneInput.value;

  let digits = input.replace(/\D/g, "");

  if (digits.startsWith("998")) {
    digits = digits.slice(3);
  }

  digits = digits.slice(0, 9);

  let formatted = "+998";

  if (digits.length > 0) formatted += "-" + digits.slice(0, 2);
  if (digits.length > 2) formatted += "-" + digits.slice(2, 5);
  if (digits.length > 5) formatted += "-" + digits.slice(5, 7);
  if (digits.length > 7) formatted += "-" + digits.slice(7, 9);

  phoneInput.value = formatted;

  setCaretPosition(phoneInput, phoneInput.value.length);
});

function setCaretPosition(ctrl, pos) {
  if (ctrl.setSelectionRange) {
    ctrl.focus();
    ctrl.setSelectionRange(pos, pos);
  } else if (ctrl.createTextRange) {
    const range = ctrl.createTextRange();
    range.collapse(true);
    range.moveEnd("character", pos);
    range.moveStart("character", pos);
    range.select();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!kursSelect.value) {
    alert("Iltimos, kursni tanlang!");
    return;
  }

  const phoneNumbers = phoneInput.value.replace(/\D/g, "");
  if (phoneNumbers.length < 12) {
    alert("Iltimos, telefon raqamingizni to‘liq kiriting!");
    return;
  }

  // TELEGRAM BOT

  const message = `
Yangi ariza:
Kurs: ${kursSelect.options[kursSelect.selectedIndex].text}
Ism: ${form.querySelector("#nameInput").value}
Yosh: ${ageInput.value}
Telefon: ${phoneInput.value}
  `;

  fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: message,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.ok) {
        main.style.display = "none";
        formCheckedDiv.style.display = "block";
      } else {
        alert("Xatolik yuz berdi, qaytadan urinib ko'ring.");
      }
    })
    .catch((err) => {
      alert("Xatolik yuz berdi: " + err.message);
    });
});