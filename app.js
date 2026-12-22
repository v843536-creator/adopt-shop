// 1. Впишите свой ник в Telegram (без символа @)
const TELEGRAM_USERNAME = "sococosn";

//
const PETS_DATA = [
  { Имя: "Turtle", rarity: "Legendary", statuses: ["F", "R"], price: 650, stock: 2, emoji: "🐢" },
  { Имя: "Frost Dragon", rarity: "Legendary", statuses: ["F", "R"], price: 3200, stock: 1, emoji: "🐉" },
  { Имя: "Unicorn", rarity: "Legendary", statuses: ["N", "F", "R"], price: 490, stock: 3, emoji: "🦄" },
  { Имя: "Cow", rarity: "Rare", statuses: ["F", "R"], price: 580, stock: 2, emoji: "🐄" },
  { Имя: "Bee", rarity: "Ultra-Rare", statuses: ["M", "F", "R"], price: 420, stock: 1, emoji: "🐝" },
];

const tgBase = "https://t.me";
document.getElementById("headerTgLink").href = tgBase + TELEGRAM_USERNAME;

let currentSearch = "";
let currentRarity = "all";
let activeStatuses = [];

const rarityClasses = { "Legendary": "r-legendary", "Ultra-Rare": "r-ultra", "Rare": "r-rare", "Uncommon": "r-uncommon" };
const statusClasses = { "M": "b-m", "N": "b-n", "F": "b-f", "R": "b-r" };

function renderPets() {
  const grid = document.getElementById("petsGrid");
  const filtered = PETS_DATA.filter(pet => {
    const matchesName = pet.name.toLowerCase().includes(currentSearch.toLowerCase());
    const matchesRarity = currentRarity === "all" || pet.rarity === currentRarity;
    const matchesStatuses = activeStatuses.every(st => pet.statuses.includes(st));
    return matchesName && matchesRarity && matchesStatuses;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty">Питомцы не найдены. Попробуйте сбросить фильтры.</div>';
    return;
  }

  grid.innerHTML = filtered.map(pet => {
    const statusText = pet.statuses.length ? pet.statuses.join("") + " " : "";
    const badgesHtml = pet.statuses.map(s => '<span class="badge ' + statusClasses[s] + '">' + s + '</span>').join("");
    const message = encodeURIComponent("Привет! Хочу купить: " + statusText + pet.name + " (" + pet.rarity + ") за " + pet.price + " ₽");
    const tgUrl = tgBase + TELEGRAM_USERNAME + "?text=" + message;

    return '<article class="card"><div><div class="card-top"><span class="rarity ' + (rarityClasses[pet.rarity] || "") + '">' + pet.rarity + '</span><div class="badges">' + badgesHtml + '</div></div><div class="pet-emoji">' + pet.emoji + '</div><div class="pet-name">' + statusText + pet.name + '</div><div class="pet-stock">В наличии: ' + pet.stock + ' шт.</div></div><div class="card-bottom"><span class="price">' + pet.price + ' ₽</span><a href="' + tgUrl + '" target="_blank" class="buy-btn">Купить</a></div></article>';
  }).join("");
}

document.getElementById("searchInput").addEventListener("input", e => { currentSearch = e.target.value; renderPets(); });

document.querySelectorAll("#rarityFilters .chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#rarityFilters .chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentRarity = btn.dataset.rarity;
    renderPets();
  });
});

document.querySelectorAll("#statusFilters .chip").forEach(btn => {
  btn.addEventListener("click", () => {
    const st = btn.dataset.status;
    btn.classList.toggle("active");
    activeStatuses = activeStatuses.includes(st) ? activeStatuses.filter(i => i !== st) : [...activeStatuses, st];
    renderPets();
  });
});

renderPets();
