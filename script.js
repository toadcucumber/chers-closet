const MAX_PATTERNS = 2;

const HORRIBLE_PATTERN_PAIRS = [
  ["PLAID", "FLORAL"]
];

const HORRIBLE_FABRIC_PATTERNS = [
  ["LEATHER", "FLORAL"]
];

const CLASHING_COLOR_PAIRS = [
  ["YELLOW", "ORANGE"],
  ["RED", "PINK"],
  ["RED", "ORANGE"],
  ["GREEN", "ORANGE"]
];

const closetData = {
  tops: [
    {
      name: "Cropped Cardigan",
      image: "yellow-cardigan.png",
      color: "YELLOW",
      pattern: "PLAID",
      season: "FALL",
      layer: "MID",
      fabric: "WOOL"
    },
    {
      name: "Floral Blouse",
      image: "Blouse.png",
      color: "PINK",
      pattern: "FLORAL",
      season: "SPRING",
      layer: "BASE",
      fabric: "SILK"
    },
    {
      name: "Polka Dot Camisole",
      image: "pola-dot.png",
      color: "RED",
      pattern: "POLKA_DOT",
      season: "SUMMER",
      layer: "BASE",
      fabric: "SATIN"
    }
  ],
  bottoms: [
    {
      name: "Pleated Mini Skirt",
      image: "mini-skirt.png",
      color: "YELLOW",
      pattern: "PLAID",
      season: "FALL",
      layer: "BASE",
      fabric: "WOOL"
    },
    {
      name: "Leather Midi Skirt",
      image: "long-skirt.png",
      color: "RED",
      pattern: "SOLID_COLOR",
      season: "FALL",
      layer: "BASE",
      fabric: "LEATHER"
    },
    {
      name: "Checkered Trousers",
      image: "checkered.png",
      color: "GREEN",
      pattern: "CHECKERED",
      season: "SPRING",
      layer: "BASE",
      fabric: "COTTON"
    },
    {
      name: "Velour Culottes",
      image: "orange pants.png",
      color: "ORANGE",
      pattern: "SOLID_COLOR",
      season: "WINTER",
      layer: "MID",
      fabric: "VELOUR"
    }
  ],
  shoes: [
    {
      name: "Platform Mary Janes",
      image: "marry-jane.png",
      color: "PINK",
      pattern: "SOLID_COLOR",
      season: "FALL",
      layer: "BASE",
      fabric: "LEATHER"
    },
    {
      name: "Strappy Sandals",
      image: "sandals.png",
      color: "BLUE",
      pattern: "FLORAL",
      season: "SUMMER",
      layer: "BASE",
      fabric: "COTTON"
    },
    {
      name: "Lace Espadrilles",
      image: "Lace.png",
      color: "RED",
      pattern: "LACE",
      season: "SPRING",
      layer: "BASE",
      fabric: "LINEN"
    },
    {
      name: "Graphic Sneakers",
      image: "Sneakers.png",
      color: "YELLOW",
      pattern: "GRAPHIC",
      season: "FALL",
      layer: "BASE",
      fabric: "NYLON"
    }
  ]
};

function hasPattern(outfit, targetPattern) {
  return outfit.some((item) => item.pattern === targetPattern);
}

function hasFabric(outfit, targetFabric) {
  return outfit.some((item) => item.fabric === targetFabric);
}

function hasColor(outfit, targetColor) {
  return outfit.some((item) => item.color === targetColor);
}

function getMismatchReason(outfit) {
  let patternCount = 0;

  for (const item of outfit) {
    if (item.pattern !== "SOLID_COLOR") {
      patternCount++;
    }
  }

  if (patternCount > MAX_PATTERNS) {
    return `Too many patterns (${patternCount}). The max is ${MAX_PATTERNS}.`;
  }

  for (const [p1, p2] of HORRIBLE_PATTERN_PAIRS) {
    if (hasPattern(outfit, p1) && hasPattern(outfit, p2)) {
      return `${p1} and ${p2} clash.`;
    }
  }

  for (const [fabric, pattern] of HORRIBLE_FABRIC_PATTERNS) {
    if (hasFabric(outfit, fabric) && hasPattern(outfit, pattern)) {
      return `${fabric} and ${pattern} clash.`;
    }
  }

  for (const [c1, c2] of CLASHING_COLOR_PAIRS) {
    if (hasColor(outfit, c1) && hasColor(outfit, c2)) {
      return `${c1} and ${c2} clash.`;
    }
  }

  return null;
}

const closedScreen = document.getElementById("closed-screen");
const openScreen = document.getElementById("open-screen");
const openBtn = document.getElementById("open-btn");

openBtn.addEventListener("click", function () {
  closedScreen.hidden = true;
  openScreen.hidden = false;
  const openSound = new Audio("magic-sparkle.mp3.wav");
  openSound.play().catch(function (err) {
    console.log("Audio failed:", err);
  });
});

let topIndex = 0;
let bottomIndex = 0;
let shoesIndex = 0;

const topDisplay = document.getElementById("top-display");
const bottomDisplay = document.getElementById("bottom-display");
const shoesDisplay = document.getElementById("shoes-display");

const prevTopBtn = document.getElementById("prev-top");
const nextTopBtn = document.getElementById("next-top");
const prevBottomBtn = document.getElementById("prev-bottom");
const nextBottomBtn = document.getElementById("next-bottom");
const prevShoesBtn = document.getElementById("prev-shoes");
const nextShoesBtn = document.getElementById("next-shoes");

const mergeBtn = document.getElementById("merge-btn");
const resultText = document.getElementById("result-text");

function renderItem(container, item) {
  container.innerHTML =
    '<img src="' + item.image + '" alt="' + item.name + '" class="item-img" />' +
    '<div class="item-name">' + item.name + '</div>';
}

function renderCloset() {
  renderItem(topDisplay, closetData.tops[topIndex]);
  renderItem(bottomDisplay, closetData.bottoms[bottomIndex]);
  renderItem(shoesDisplay, closetData.shoes[shoesIndex]);
}

function wrapIndex(current, delta, length) {
  return (current + delta + length) % length;
}

prevTopBtn.addEventListener("click", function () {
  topIndex = wrapIndex(topIndex, -1, closetData.tops.length);
  renderCloset();
});

nextTopBtn.addEventListener("click", function () {
  topIndex = wrapIndex(topIndex, 1, closetData.tops.length);
  renderCloset();
});

prevBottomBtn.addEventListener("click", function () {
  bottomIndex = wrapIndex(bottomIndex, -1, closetData.bottoms.length);
  renderCloset();
});

nextBottomBtn.addEventListener("click", function () {
  bottomIndex = wrapIndex(bottomIndex, 1, closetData.bottoms.length);
  renderCloset();
});

prevShoesBtn.addEventListener("click", function () {
  shoesIndex = wrapIndex(shoesIndex, -1, closetData.shoes.length);
  renderCloset();
});

nextShoesBtn.addEventListener("click", function () {
  shoesIndex = wrapIndex(shoesIndex, 1, closetData.shoes.length);
  renderCloset();
});

mergeBtn.addEventListener("click", function () {
  const selectedOutfit = [
    closetData.tops[topIndex],
    closetData.bottoms[bottomIndex],
    closetData.shoes[shoesIndex]
  ];

  const mismatchReason = getMismatchReason(selectedOutfit);

  if (mismatchReason === null) {
    resultText.textContent = "Match!";
    new Audio("so-fab.mp3.wav").play().catch(function (err) {
      console.log("Audio failed:", err);
    });
  } else {
    resultText.textContent = "Mismatch: " + mismatchReason;
    new Audio("ew.mp3.wav").play().catch(function (err) {
      console.log("Audio failed:", err);
    });
  }
});

renderCloset();