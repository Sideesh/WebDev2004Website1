document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Show More Info";
  toggleBtn.style.marginTop = "1rem";

  const target = document.querySelector(".features");
  target.appendChild(toggleBtn);

  const extraText = document.createElement("p");
  extraText.textContent = "Each bear is hand-finished by our expert makers in St. Louis.";
  extraText.style.display = "none";
  target.appendChild(extraText);

  toggleBtn.addEventListener("click", () => {
    if (extraText.style.display === "none") {
      extraText.style.display = "block";
      toggleBtn.textContent = "Hide Info";
    } else {
      extraText.style.display = "none";
      toggleBtn.textContent = "Show More Info";
    }
  });
});
