const dialValues = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

const phoneImage = document.getElementById("phoneImage");
const dial = document.getElementById("dial");
const dialFace = document.getElementById("dialFace");
const dialTemplate = document.getElementById("dialDigitTemplate");
const numberDisplay = document.getElementById("numberDisplay");
const callButton = document.getElementById("callButton");
const statusText = document.getElementById("statusText");

let isDialing = false;
let dialedNumber = "";

function sanitizeNumber(value) {
  return value.replace(/[^\d+]/g, "");
}

function setStatus(message) {
  statusText.textContent = message;
}

function getDialableDigitsCount() {
  return dialedNumber.replace(/\D/g, "").length;
}

function getCallableNumber() {
  return dialedNumber.replace(/\D/g, "");
}

function syncUi() {
  numberDisplay.textContent = dialedNumber;
  const hasCompleteNumber = getDialableDigitsCount() === 10;
  callButton.disabled = !hasCompleteNumber;
  callButton.classList.toggle("hidden", !hasCompleteNumber);
}

function animateDial(digit) {
  const stepsFromStop = digit === "0" ? 10 : Number(digit);
  const rotation = stepsFromStop * 28;
  dial.classList.remove("returning");
  dial.style.setProperty("--dial-rotation", `${rotation}deg`);

  requestAnimationFrame(() => {
    dial.classList.add("returning");
    setTimeout(() => {
      dial.style.setProperty("--dial-rotation", "0deg");
    }, 60);
  });
}

function appendDigit(digit) {
  if (isDialing) {
    return;
  }

  isDialing = true;
  animateDial(digit);

  setTimeout(() => {
    dialedNumber = sanitizeNumber(`${dialedNumber}${digit}`);
    setStatus("");
    syncUi();
    isDialing = false;
  }, 720);
}

function syncDialFace() {
  const parentRect = phoneImage.getBoundingClientRect();
  const dialRect = dialFace.getBoundingClientRect();

  dialFace.style.backgroundSize = `${parentRect.width}px ${parentRect.height}px`;
  dialFace.style.backgroundPosition = `${-(dialRect.left - parentRect.left)}px ${-(
    dialRect.top - parentRect.top
  )}px`;
}

function buildDial() {
  const radius = 35.6;
  const centerX = 51.4;
  const centerY = 51.4;
  const startAngle = 296;
  const stepAngle = -26.3;

  dialValues.forEach((digit, index) => {
    const node = dialTemplate.content.firstElementChild.cloneNode(true);
    const angle = ((startAngle + index * stepAngle) * Math.PI) / 180;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    node.style.left = `${x}%`;
    node.style.top = `${y}%`;
    node.style.transform = "translate(-50%, -50%)";
    node.setAttribute("aria-label", `Dial ${digit}`);
    node.addEventListener("click", () => appendDigit(digit));
    dial.appendChild(node);
  });
}

function placeCall() {
  const callableNumber = getCallableNumber();

  if (!callableNumber) {
    return;
  }

  setStatus(`Handing off ${callableNumber} to your device's calling app...`);
  window.location.href = `tel:${callableNumber}`;
}

window.addEventListener("resize", syncDialFace);
phoneImage.addEventListener("load", syncDialFace);
callButton.addEventListener("click", placeCall);

buildDial();
syncDialFace();
syncUi();
