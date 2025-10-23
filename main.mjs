const container = document.querySelector(".container");
const choices = document.querySelector(".choices");

// Listen for change events on the form
container.addEventListener("change", (event) => {
  event.preventDefault();

  // Mimic selectedOptions like in select element
  const selectedOptions = Array.from(
    container.querySelectorAll('input[type="checkbox"]:checked')
  );

  const selectedNumbers = Array.from(selectedOptions, (input) =>
    input.parentElement.getAttribute("data-value")
  );
  console.log("Selected Numbers:", selectedNumbers); // Debugging line

  // Clear choices and display selected numbers
  choices.innerHTML = "";
  selectedNumbers.forEach((value) => {
    const label = container.querySelector(`label[data-value="${value}"]`);
    if (label) {
      choices.appendChild(label.cloneNode(true));
    }
  });
});
