const textInputEl = document.querySelector("#name-input");
const nameEl = document.querySelector("#name-output");

textInputEl.addEventListener("input", (event) => {
  nameEl.textContent = event.currentTarget.value.trim() || "Anonymous";
});
