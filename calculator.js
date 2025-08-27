const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");

let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    if (value) {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

equalsBtn.addEventListener("click", () => {
  try {
    currentInput = eval(currentInput).toString();
    display.value = currentInput;
  } catch {
    display.value = "Error";
    currentInput = "";
  }
});

clearBtn.addEventListener("click", () => {
  currentInput = "";
  display.value = "";
});

document.addEventListener("keydown", (event) => {
  if ("0123456789+-*/.".includes(event.key)) {
    currentInput += event.key;
    display.value = currentInput;
  } else if (event.key === "Enter") {
    try {
      currentInput = eval(currentInput).toString();
      display.value = currentInput;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } else if (event.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (event.key.toLowerCase() === "c") {
    currentInput = "";
    display.value = "";
  }
});