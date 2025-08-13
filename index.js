const bgAnimation = document.getElementById('bgAnimation');

const numberOfColorBoxes = 20;

for (let i = 0; i < numberOfColorBoxes; i++) {
    const colorBox = document.createElement('div');
    colorBox.classList.add('colorBox');
    bgAnimation.append(colorBox)
}

const writeSpan = document.querySelector(".write");

// Array of texts to be animated sequentially
const texts = ["Full Stack Developer", "Freelancer"];
let textIndex = 0; // Index to track the current text in the array
let charIndex = 0; // Index to track the current character being typed

// Function to type out text
function typeText() {
  const currentText = texts[textIndex];

  if (charIndex < currentText.length) {
    writeSpan.textContent += currentText.charAt(charIndex);
    charIndex++;
    setTimeout(typeText, 100); // Typing speed (in milliseconds)
  } else {
    setTimeout(eraseText, 1000); // Wait before starting to erase
  }
}

// Function to erase text
function eraseText() {
  if (charIndex > 0) {
    writeSpan.textContent = writeSpan.textContent.slice(0, -1);
    charIndex--;
    setTimeout(eraseText, 50); // Erasing speed (in milliseconds)
  } else {
    textIndex = (textIndex + 1) % texts.length; // Move to the next text
    setTimeout(typeText, 500); // Pause before typing the next text
  }
}

// Start the typing animation
typeText();



