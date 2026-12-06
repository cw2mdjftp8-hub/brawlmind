
// База бойцов Brawl Stars

const allEnemies = [
  "8-БИТ", "Алли", "Амбер", "Анджело", "Эш",
  "Барли", "Беа", "Белль", "Берри", "Биби",
  "Бо", "Бонни", "Брок", "Булл", "Бастер",
  "Базз", "Байрон", "Карл", "Чарли", "Честер",
  "Чак", "Клэнси", "Колетт", "Кольт", "Корделиус",
  "Кроу", "Дэррил", "Даг", "Драко", "Динамайк",
  "Эдгар", "Эль Примо", "Эмз", "Ив", "Фэнг",
  "Фрэнк", "Гэйл", "Джин", "Грей", "Грифф",
  "Гром", "Гас", "Хэнк", "Джеки", "Джанет",
  "Джесси", "Джуджу", "Кенджи", "Кит", "Ларри и Лори",
  "Леон", "Лили", "Лола", "Лу", "Мэйси",
  "Мэнди", "Макс", "Мег", "Мелоди", "Мико",
  "Мо", "Мортис", "Мистер П.", "Нани", "Нита",
  "Олли", "Отис", "Пэм", "Перл", "Пенни",
  "Пайпер", "Поко", "Р-Т", "Рико", "Роза",
  "Руффс", "Сэм", "Сэнди", "Шейд", "Шелли",
  "Сириус", "Спайк", "Спраут", "Сквик", "Стью",
  "Сёрдж", "Тара", "Тик", "Виллоу", "Вольт",
  "Зигги"
];

// База рекомендованных бойцов

const brawlers = [
  {
    name: "Гэйл",
    emoji: "🌪️",
    enemies: ["edgar", "mortis", "fang", "bull", "buzz"],
    modes: ["brawlball", "gem", "hotzone"],
    maps: ["center", "mine", "open", "bush", "walls", "mixed"],
    power: 94,
    description: "Отбрасывает противников, контролирует пространство и останавливает опасные сближения."
  },
  {
    name: "Лу",
    emoji: "❄️",
    enemies: ["edgar", "mortis", "bull", "fang"],
    modes: ["brawlball", "gem", "hotzone"],
    maps: ["center", "open", "walls", "mixed"],
    power: 89,
    description: "Замедляет врагов, контролирует проходы и защищает важные зоны."
  },
  {
    name: "Эмз",
    emoji: "💜",
    enemies: ["edgar", "mortis", "fang", "bibi"],
    modes: ["brawlball", "gem", "hotzone"],
    maps: ["center", "bush", "mixed"],
    power: 87,
    description: "Наказывает противников за сближение и хорошо контролирует узкие участки."
  },
  {
    name: "Шелли",
    emoji: "💥",
    enemies: ["edgar", "mortis", "bull", "fang", "buzz", "sam"],
    modes: ["brawlball", "showdown"],
    maps: ["bush", "center", "mixed"],
    power: 93,
    description: "Опасна на близкой дистанции и способна остановить агрессивного противника."
  },
  {
    name: "Джесси",
    emoji: "⚡",
    enemies: ["bull", "mortis", "edgar"],
    modes: ["gem", "brawlball", "hotzone"],
    maps: ["mine", "center", "mixed"],
    power: 82,
    description: "Турель помогает удерживать территорию и оказывать постоянное давление."
  },
  {
    name: "Кольт",
    emoji: "🔫",
    enemies: ["spike", "leon", "crow"],
    modes: ["heist", "knockout"],
    maps: ["open", "mine"],
    power: 85,
    description: "Использует дальность и высокий урон на открытых картах."
  },
  {
    name: "Бо",
    emoji: "🏹",
    enemies: ["mortis", "edgar", "lily"],
    modes: ["gem", "knockout", "hotzone"],
    maps: ["bush", "center", "mixed"],
    power: 86,
    description: "Контролирует кусты, проходы и ограничивает перемещение врагов."
  },
  {
    name: "Грифф",
    emoji: "💰",
    enemies: ["bull", "frank", "bibi", "sam"],
    modes: ["heist", "brawlball"],
    maps: ["center", "mine", "mixed"],
    power: 86,
    description: "Наносит высокий урон и хорошо справляется с противниками с большим запасом здоровья."
  },
  {
    name: "Корделиус",
    emoji: "🍄",
    enemies: ["mortis", "edgar", "leon", "fang"],
    modes: ["showdown", "brawlball"],
    maps: ["bush", "center", "mixed"],
    power: 91,
    description: "Может изолировать опасного противника и лишить его поддержки команды."
  },
  {
    name: "Сэнди",
    emoji: "🏜️",
    enemies: ["edgar", "mortis", "bull"],
    modes: ["gem", "brawlball", "hotzone"],
    maps: ["center", "bush", "mixed"],
    power: 88,
    description: "Помогает команде контролировать территорию и создавать удобные моменты для атаки."
  },
  {
    name: "Спайк",
    emoji: "🌵",
    enemies: ["bull", "frank", "bibi", "sam"],
    modes: ["gem", "heist", "hotzone"],
    maps: ["center", "mine", "mixed"],
    power: 90,
    description: "Создаёт угрозу для противников с большим запасом здоровья и контролирует зоны."
  },
  {
    name: "Пайпер",
    emoji: "🎯",
    enemies: ["frank", "bull", "bibi"],
    modes: ["knockout", "gem"],
    maps: ["open"],
    power: 91,
    description: "Использует преимущество дальности и опасна на открытых картах."
  },
  {
    name: "Нита",
    emoji: "🐻",
    enemies: ["bull", "frank", "sam"],
    modes: ["heist", "gem", "hotzone"],
    maps: ["center", "mine", "mixed"],
    power: 83,
    description: "Медведь помогает давить на противника и отвлекать его от целей."
  },
  {
    name: "Фрэнк",
    emoji: "🔨",
    enemies: ["mortis", "edgar", "lily"],
    modes: ["brawlball", "hotzone"],
    maps: ["center", "bush", "walls"],
    power: 84,
    description: "Обладает большим запасом здоровья и способен контролировать пространство."
  },
  {
    name: "Гас",
    emoji: "👻",
    enemies: ["mortis", "edgar", "fang"],
    modes: ["gem", "knockout"],
    maps: ["open", "center", "mixed"],
    power: 85,
    description: "Поддерживает союзников щитами и помогает переживать опасные атаки."
  },
  {
    name: "Бастер",
    emoji: "🎬",
    enemies: ["piper", "brock", "belle"],
    modes: ["brawlball", "gem"],
    maps: ["center", "walls", "mixed"],
    power: 88,
    description: "Защищает команду и помогает противостоять дальним атакам."
  },
  {
    name: "Рико",
    emoji: "🎯",
    enemies: ["bull", "frank", "sam"],
    modes: ["heist", "gem"],
    maps: ["walls", "mine"],
    power: 87,
    description: "Использует отскоки снарядов и особенно эффективен на картах с препятствиями."
  },
  {
    name: "Кроу",
    emoji: "🐦‍⬛",
    enemies: ["frank", "bull", "sam"],
    modes: ["gem", "showdown"],
    maps: ["open", "mixed"],
    power: 89,
    description: "Постоянно наносит урон, мешает восстановлению здоровья и ослабляет противников."
  },
  {
    name: "Чарли",
    emoji: "🕷️",
    enemies: ["frank", "bull", "bibi", "sam"],
    modes: ["gem", "brawlball", "hotzone"],
    maps: ["center", "bush", "mixed"],
    power: 88,
    description: "Может временно выводить опасного противника из командного боя."
  },
  {
    name: "Мэйси",
    emoji: "🎯",
    enemies: ["edgar", "fang", "mortis"],
    modes: ["knockout", "gem", "brawlball"],
    maps: ["open", "center", "mixed"],
    power: 86,
    description: "Помогает сдерживать агрессивных противников и наносить урон на расстоянии."
  }
];


const enemiesContainer = document.getElementById("enemies");

const historyList = document.getElementById("historyList");
const clearHistoryButton = document.getElementById("clearHistory");

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem("brawlmindHistory")) || [];
  } catch {
    return [];
  }
}

function saveToHistory(enemies, recommendations, mode) {
  const history = getHistory();

  history.unshift({
    date: new Date().toLocaleString("ru-RU"),
    enemies: enemies,
    mode: mode,
    recommendations: recommendations
  });

  localStorage.setItem(
    "brawlmindHistory",
    JSON.stringify(history.slice(0, 10))
  );

  renderHistory();
}

function renderHistory() {
  const history = getHistory();

  if (!historyList) return;

  if (history.length === 0) {
    historyList.innerHTML = "<p>Пока нет сохранённых анализов.</p>";
    return;
  }

  historyList.innerHTML = history.map(item => `
    <div class="history-card">
      <strong>${item.date}</strong>
      <p>Противники: ${item.enemies.join(", ")}</p>
      <p>Режим: ${item.mode}</p>
      <p>Рекомендации: ${item.recommendations.join(", ")}</p>
    </div>
  `).join("");
}

if (clearHistoryButton) {
  clearHistoryButton.addEventListener("click", () => {
    localStorage.removeItem("brawlmindHistory");
    renderHistory();
  });
}

renderHistory();

const analyzeButton = document.getElementById("analyze");
const results = document.getElementById("results");

let selectedEnemies = [];

// Создаём поле поиска
const search = document.createElement("input");
search.type = "search";
search.id = "enemySearch";
search.placeholder = "🔎 Найти бойца...";
search.style.cssText =
  "width:100%;padding:14px;margin:12px 0;border-radius:12px;border:1px solid #555;background:#17172a;color:white;font-size:16px;";

enemiesContainer.parentElement.insertBefore(search, enemiesContainer);

// Приводим имя к формату для алгоритма

function enemyKey(name) {
  const keys = {
    "Эдгар": "edgar",
    "Мортис": "mortis",
    "Спайк": "spike",
    "Леон": "leon",
    "Фэнг": "fang",
    "Булл": "bull",
    "Базз": "buzz",
    "Биби": "bibi",
    "Сэм": "sam",
    "Лили": "lily",
    "Фрэнк": "frank",
    "Пайпер": "piper",
    "Брок": "brock",
    "Белль": "belle",
    "Кроу": "crow"
  };

  return keys[name] || name.toLowerCase();
}


// Показываем список бойцов

function renderEnemies(filter = "") {
  const filtered = allEnemies.filter(name =>
    name.toLowerCase().includes(filter.toLowerCase())
  );

  enemiesContainer.innerHTML = filtered.map(name => {
    const key = enemyKey(name);
    const active = selectedEnemies.includes(key);

    return `
      <button
        class="enemy ${active ? "active" : ""}"
        type="button"
        data-enemy="${key}"
      >
        <span class="enemy-icon">
          ${getBrawlerEmoji(name)}
        </span>
        <span>${name}</span>
      </button>
    `;
  }).join("");

  if (filtered.length === 0) {
    enemiesContainer.innerHTML =
      "<p>Боец не найден. Попробуй другое имя.</p>";
  }
}


function getBrawlerEmoji(name) {
  const emojis = {
    "8-БИТ": "🕹️",
    "Алли": "🐊",
    "Амбер": "🔥",
    "Анджело": "🪽",
    "Эш": "🧹",
    "Барли": "🍾",
    "Беа": "🐝",
    "Белль": "⚡",
    "Берри": "🍦",
    "Биби": "🏏",
    "Бо": "🏹",
    "Бонни": "🚀",
    "Брок": "🚀",
    "Булл": "🐂",
    "Бастер": "🎬",
    "Базз": "🦖",
    "Байрон": "🧪",
    "Карл": "⛏️",
    "Чарли": "🕷️",
    "Честер": "🎭",
    "Чак": "🚂",
    "Клэнси": "🦞",
    "Колетт": "📚",
    "Кольт": "🔫",
    "Корделиус": "🍄",
    "Кроу": "🐦‍⬛",
    "Дэррил": "🛢️",
    "Даг": "🌭",
    "Драко": "🐉",
    "Динамайк": "💣",
    "Эдгар": "🥊",
    "Эль Примо": "🤼",
    "Эмз": "💜",
    "Ив": "🚀",
    "Фэнг": "🥋",
    "Фрэнк": "🔨",
    "Гэйл": "🌪️",
    "Джин": "🧞",
    "Грей": "🎩",
    "Грифф": "💰",
    "Гром": "💥",
    "Гас": "👻",
    "Хэнк": "🦐",
    "Джеки": "🚧",
    "Джанет": "🎤",
    "Джесси": "⚡",
    "Джуджу": "🔮",
    "Кенджи": "🍣",
    "Кит": "🐱",
    "Ларри и Лори": "👮",
    "Леон": "🦎",
    "Лили": "🌺",
    "Лола": "💃",
    "Лу": "❄️",
    "Мэйси": "🎯",
    "Мэнди": "🍬",
    "Макс": "⚡",
    "Мег": "🤖",
    "Мелоди": "🎵",
    "Мико": "🐒",
    "Мо": "🐹",
    "Мортис": "🦇",
    "Мистер П.": "🐧",
    "Нани": "🤖",
    "Нита": "🐻",
    "Олли": "🛹",
    "Отис": "🎨",
    "Пэм": "❤️",
    "Перл": "🍪",
    "Пенни": "🏴‍☠️",
    "Пайпер": "🎯",
    "Поко": "🎸",
    "Р-Т": "📡",
    "Рико": "🎯",
    "Роза": "🌹",
    "Руффс": "🐶",
    "Сэм": "🥊",
    "Сэнди": "🏜️",
    "Шейд": "👻",
    "Шелли": "💥",
    "Сириус": "🌌",
    "Спайк": "🌵",
    "Спраут": "🌱",
    "Сквик": "🫧",
    "Стью": "🏍️",
    "Сёрдж": "🦸",
    "Тара": "🔮",
    "Тик": "💣",
    "Виллоу": "🐟",
    "Вольт": "⚡",
    "Зигги": "⚡"
  };

  return emojis[name] || "🎮";
}


// Выбор противников
enemiesContainer.addEventListener("click", event => {
  const button = event.target.closest(".enemy");
  if (!button) return;

  const key = button.dataset.enemy;

  if (selectedEnemies.includes(key)) {
    selectedEnemies = selectedEnemies.filter(item => item !== key);
  } else {
    if (selectedEnemies.length >= 3) {
      alert("Можно выбрать не больше трёх противников!");
      return;
    }
    selectedEnemies.push(key);
  }

  renderEnemies(search.value);
});

search.addEventListener("input", () => {
  renderEnemies(search.value);
});

// Настройки матча
function calculateScore(brawler, mode, map, rank, enemies) {
  let score = 45;

  if (brawler.modes.includes(mode)) score += 15;
  if (brawler.maps.includes(map)) score += 15;

  const counterCount = enemies.filter(enemy =>
    brawler.enemies.includes(enemy)
  ).length;

  score += Math.min(counterCount * 7, 21);

  if (rank === "pro") {
    score += brawler.power >= 85 ? 5 : 2;
  } else if (rank === "high") {
    score += 4;
  }

  return Math.min(score, 100);
}


function getModeAdvice(mode) {
  const advice = {
    gem: "Старайся контролировать центр карты и не рисковать бойцом, который несёт кристаллы.",
    brawl: "Следи за безопасностью и не вступай в бой сразу с несколькими противниками.",
    ball: "Используй контроль и отбрасывание врагов, чтобы создавать возможности для атаки.",
    heist: "Ищи возможность наносить урон сейфу, одновременно защищая свою территорию.",
    hotzone: "Удерживай зону и не позволяй противникам вытеснить твою команду.",
    knockout: "Играй осторожно, используй укрытия и старайся сохранить численное преимущество."
  };

  return advice[mode] || "Играй от особенностей выбранного бойца и контролируй карту.";
}

function getBrawlerAdvice(brawler, enemies) {
  const matched = enemies.filter(enemy =>
    brawler.enemies.includes(enemy)
  );

  if (matched.length > 0) {
    return "Этот боец имеет подходящие инструменты против выбранных соперников. Используй его контроль, дальность или урон, чтобы ограничивать их возможности.";
  }

  return "Прямого контрпика среди заданных характеристик не обнаружено. Выбор основан на сочетании режима, карты и общей оценки бойца.";
}

// Анализ матча
function analyzeMatch() {
  const modeValue = document.getElementById("mode").value;
  const mapValue = document.getElementById("map").value;
  const rank = document.getElementById("rank").value;

  const modeMap = {
    gem: "gem",
    brawl: "showdown",
    ball: "brawlball",
    heist: "heist",
    hotzone: "hotzone",
    knockout: "knockout"
  };

  const mode = modeMap[modeValue] || modeValue;
  const map = mapValue;

  if (selectedEnemies.length === 0) {
    
results.innerHTML = `
  <div class="result-title">🏆 Результаты анализа</div>

  <p class="hint">
    Выбрано противников: ${selectedEnemies.length}
  </p>

  ${topThree.map((brawler, index) => {
    const matched = selectedEnemies.filter(enemy =>
      brawler.enemies.includes(enemy)
    );

    const enemyNames = matched.map(enemy => {
      const found = allEnemies.find(name =>
        enemyKey(name) === enemy
      );
      return found || enemy;
    });

    return `
      <div class="result-card ${index === 0 ? "best" : ""}">
        <div class="rank-label">
          ${index === 0 ? "⭐ ЛУЧШАЯ РЕКОМЕНДАЦИЯ" :
            `РЕКОМЕНДАЦИЯ №${index + 1}`}
        </div>

        <div class="result-top">
          <div class="brawler-name">
            ${brawler.emoji} ${brawler.name}
          </div>
          <div class="score">
            ${brawler.score}<small>/100</small>
          </div>
        </div>

        <div class="progress">
          <span style="width:${brawler.score}%"></span>
        </div>

        <p><strong>Описание:</strong> ${brawler.description}</p>

        <div class="tactic-info">
          <p><strong>🎯 Почему подходит:</strong></p>
          <p>${getBrawlerAdvice(brawler, selectedEnemies)}</p>

          <p><strong>⚔️ Против кого эффективен:</strong></p>
          <p>
            ${enemyNames.length
              ? enemyNames.join(", ")
              : "Прямой контрпик не найден"}
          </p>

          <p><strong>🗺️ Совет по режиму:</strong></p>
          <p>${getModeAdvice(modeValue)}</p>
        </div>
      </div>
    `;
  }).join("")}

  <p class="hint">
    Оценка рассчитана демонстрационным алгоритмом BrawlMind.
    Это не официальная статистика побед.
  </p>
`;

    return;
  }

  const ranked = brawlers.map(brawler => ({
    ...brawler,
    score: calculateScore(
      brawler,
      mode,
      map,
      rank,
      selectedEnemies
    )
  })).sort((a, b) => b.score - a.score);

  const topThree = ranked.slice(0, 3);
  saveToHistory(
  selectedEnemies,
  topThree.map(brawler => brawler.name),
  modeValue
);

  results.innerHTML = `
    <div class="result-title">🏆 Результаты анализа</div>

    <p class="hint">
      Выбранные противники: ${selectedEnemies.length}
    </p>

    ${topThree.map((brawler, index) => `
      <div class="result-card ${index === 0 ? "best" : ""}">
        <div class="rank-label">
          ${index === 0 ? "⭐ ЛУЧШАЯ РЕКОМЕНДАЦИЯ" :
            `РЕКОМЕНДАЦИЯ №${index + 1}`}
        </div>

        <div class="result-top">
          <div class="brawler-name">
            ${brawler.emoji} ${brawler.name}
          </div>
          <div class="score">
            ${brawler.score}<small>/100</small>
          </div>
        </div>

        <div class="progress">
          <span style="width:${brawler.score}%"></span>
        </div>

        <p>${brawler.description}</p>
      </div>
    `).join("")}

    <p class="hint">
      Оценка рассчитана демонстрационным алгоритмом BrawlMind.
      Это не реальная статистика побед.
    </p>
  `;

  results.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

analyzeButton.addEventListener("click", analyzeMatch);

// Первоначальная загрузка списка
renderEnemies();
