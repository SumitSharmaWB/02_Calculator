const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let current = "";

// Update display
function updateDisplay(value) {
  input.value = value || "0";
}

// Clear all
function clearAll() {
  current = "";
  updateDisplay(current);
}

// Delete last character
function deleteLast() {
  current = current.slice(0, -1);
  updateDisplay(current);
}

// Calculate safely
function calculate() {
  try {
    // only allow numbers and operators
    if (/^[0-9+\-*/%.]+$/.test(current)) {
      current = Function(`return ${current}`)().toString();
      updateDisplay(current);
    } else {
      updateDisplay("Error");
    }
  } catch {
    updateDisplay("Error");
  }
}

buttons.forEach(button => {
  button.addEventListener("click", e => {
    const value = e.target.innerText;

    switch (value) {
      case "AC":
        clearAll();
        break;
      case "DEL":
        deleteLast();
        break;
      case "=":
        calculate();
        break;
      default:
        current += value;
        updateDisplay(current);
    }
  });
});


// extra mindless things - I want to practice the DOM here.

// const body = document.querySelector("body");
// const header = document.createElement("header");
// const h1 = document.createElement("h1");

// h1.textContent = "Calculator ~ Made By Sumit";

// // Append the h1 element to the header
// header.appendChild(h1);

// // Add the CSS class to the header element, not the h1
// header.classList.add("calculator-heading");

// // Append the header to the body
// body.prepend(header);


// ==============================================================
// I failed to create desired element with using JS thru DOM.
// ==============================================================
