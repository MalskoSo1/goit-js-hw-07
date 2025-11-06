const itemsEl = document.querySelectorAll(".item");

console.log(`Number of categories: ${itemsEl.length}`);

itemsEl.forEach((item) => {
  const title = item.querySelector("h2").textContent;
  console.log(`Category: ${title}`);

  const elements = item.querySelectorAll("li");
  console.log(`Elements: ${elements.length}`);
});
