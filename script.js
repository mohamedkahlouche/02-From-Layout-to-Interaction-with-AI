// Theme toggle functionality
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const icon = themeToggle.querySelector("i");
const text = themeToggle.querySelector("span");

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light";
if (currentTheme === "light") {
  body.classList.add("light-mode");
  icon.textContent = "☀️";
  text.textContent = "Light Mode";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    icon.textContent = "🌙";
    text.textContent = "Dark Mode";
    localStorage.setItem("theme", "dark");
  } else {
    icon.textContent = "☀️";
    text.textContent = "Light Mode";
    localStorage.setItem("theme", "light");
  }
});

// Add to cart button functionality
const addToCartButtons = document.querySelectorAll(".card-button");
addToCartButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const productName = this.parentElement.querySelector("h3").textContent;
    const originalText = this.textContent;

    this.textContent = "Added!";
    this.style.background = "linear-gradient(135deg, #4CAF50, #45a049)";

    setTimeout(() => {
      this.textContent = originalText;
      this.style.background = "";
    }, 1800);

    console.log(`Added ${productName} to cart`);
  });
});
