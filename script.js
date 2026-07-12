const button = document.getElementById("greet-btn");
const output = document.getElementById("greet-output");

if (button) {
  button.addEventListener("click", function () {
    output.textContent = "Thanks for stopping by Ink & Ivy Tattoo!";
  });
}

const nameButton = document.getElementById("name-btn");
const nameInput = document.getElementById("name-input");
const nameOutput = document.getElementById("name-output");

if (nameButton) {
  nameButton.addEventListener("click", function () {
    const userName = nameInput.value;

    if (userName === "") {
      nameOutput.textContent = "Please enter your name first!";
    } else {
      nameOutput.textContent = "Welcome to Ink & Iron, " + userName + "!";
    }
  });
}

const sizes = ["Small (2-4 in)", "Medium (4-6 in)", "Large (6-10 in)", "Extra Large (10+ in)"];
const times = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

const sizeSelect = document.getElementById("size-select");
const timeSelect = document.getElementById("appt-time");

function populateDropdown(selectElement, optionsArray) {
  for (let i = 0; i < optionsArray.length; i++) {
    const option = document.createElement("option");
    option.value = optionsArray[i];
    option.textContent = optionsArray[i];
    selectElement.appendChild(option);
  }
}

populateDropdown(sizeSelect, sizes);
populateDropdown(timeSelect, times);
