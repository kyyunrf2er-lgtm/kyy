const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const moodSelect = document.getElementById("mood");
const btn = document.getElementById("btn");
const list = document.getElementById("list");
function makeMoodImage(bgColor, emoji) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">
      <rect width="120" height="120" rx="20" fill="${bgColor}" />
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="60">${emoji}</text>
    </svg>
  `;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const moodImages = {
  happy: makeMoodImage("#fef08a", "😄"),
  calm: makeMoodImage("#bae6fd", "😌"),
  sad: makeMoodImage("#e2e8f0", "😢"),
  angry: makeMoodImage("#fecaca", "😠"),
  love: makeMoodImage("#fbcfe8", "🥰"),
};

btn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  const mood = moodSelect.value;

  if (!title && !content) {
    alert("請先輸入主題或想說的話！");
    return;
  }

  const emptyTip = list.querySelector(".empty-tip");
  if (emptyTip) emptyTip.remove();

  const card = document.createElement("div");
  card.className = "post-card";

  const img = document.createElement("img");
  img.className = "mood-img";
  img.src = moodImages[mood];
  img.alt = mood;

  const textBox = document.createElement("div");
  textBox.className = "post-text";

  const h4 = document.createElement("h4");
  h4.textContent = title || "無主題";

  const p = document.createElement("p");
  p.textContent = content;

  textBox.appendChild(h4);
  textBox.appendChild(p);
  card.appendChild(img);
  card.appendChild(textBox);


  list.prepend(card);
  
  titleInput.value = "";
  contentInput.value = "";
});
