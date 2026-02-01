const wishes = [
  "Your eyes got my heart falling for you ❤️",
  "You are my favorite miracle 💫",
  "With you, life feels complete 💕",
  "Okarike okaram, forever 💍",
  "You are my peace in chaos 🤍",
  "My heart chose you, again and again ❤️",
  "Every smile of yours is my strength 😊",
  "You make love feel easy 💖",
  "Anni vachina kalsi undam 🤝",
  "You are my home 🏡",
  "I see my forever in you 💍",
  "Your love healed me 🥺",
  "With you, I found myself 💫",
  "Every day with you is a blessing 🌸",
  "You are my always ❤️",
  "I trust my heart because it chose you 💕",
  "You make ordinary days magical ✨",
  "My soul recognizes yours 💞",
  "You are my greatest gift 🎁",
  "My love for you grows daily 🌹",
  "Life makes sense with you ❤️",
  "I’m grateful for you, always 🙏",
  "You are my forever ♾️"
];

let index = 0;

function showWish() {
  if (index < wishes.length) {
    document.getElementById("wishText").innerText = wishes[index];
    index++;
  } else {
    document.getElementById("wishText").innerText =
      "Happy Birthday Nanna ❤️ Forever yours, Idiot 💞";
  }
}
