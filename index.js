// Get button element
const button = document.getElementById("myButton");
const result = document.getElementById("result");

// Add click event
button.addEventListener("click", function() {
  result.textContent = "You clicked the button!";
});