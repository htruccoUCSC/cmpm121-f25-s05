// CMPM 121 Smelly Code Activity

// This variable keeps track of the counter
let counter: number = 0;

// These constants are for button IDs and heading text
const incrementID: string = "increment",
  counterID: string = "counter",
  headerText: string = "CMPM 121 Project";

// Create the HTML for the counter
document.body.innerHTML = `
    <h1>${headerText}</h1>
    <p>Counter: <span id="${counterID}">0</span></p>
    <button id="${incrementID}">Click Me!</button>
    <button id="dec">Decrement</button>
    <button id="reset">Reset</button>
  `;

// Get the increment button element from the document
const incrementButton: HTMLButtonElement = document.getElementById(
  incrementID,
)! as HTMLButtonElement;
// Get the decrement button element from the document
const decrementButton: HTMLButtonElement = document.getElementById(
  "dec",
)! as HTMLButtonElement;
// Get the reset button element from the document
const resetButton: HTMLButtonElement = document.getElementById(
  "reset",
)! as HTMLButtonElement;
// Get the counter span element from the document
const counterElement: HTMLElement = document.getElementById(
  counterID,
)! as HTMLElement;

// Add click event to the increment button
incrementButton.addEventListener("click", () => {
  // Increase the counter by 1
  counter++;
  // Update the counter display
  counterElement.innerHTML = `${counter}`;
  // Update the document title
  document.title = "Clicked " + counter;
  // Change the background color based on even/odd count
  document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
});

// Add click event to the decrement button
decrementButton.addEventListener("click", () => {
  // Decrease the counter by 1
  counter--;
  // Update the counter display
  counterElement.innerHTML = `${counter}`;
  // Update the document title
  document.title = "Clicked " + counter;
  // Change the background color based on even/odd count
  document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
});

// Add click event to the reset button
resetButton.addEventListener("click", () => {
  // Reset the counter to 0
  counter = 0;
  // Update the counter display
  counterElement.innerHTML = `${counter}`;
  // Update the document title
  document.title = "Clicked " + counter;
  // Change the background color based on even/odd count
  document.body.style.backgroundColor = counter % 2 ? "pink" : "lightblue";
});
