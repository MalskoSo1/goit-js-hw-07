function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const refs = {
  body: document.querySelector("body"),
  color: document.querySelector(".color"),
  btnChangeColor: document.querySelector(".change-color"),
};

refs.btnChangeColor.addEventListener("click", getChangeColor);

function getChangeColor() {
  const newColor = getRandomHexColor();
  refs.color.textContent = newColor;
  refs.body.style.backgroundColor = newColor;
}
