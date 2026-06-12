const waste = [
  { name: "📰 Zeitung", bin: "papier", explain: "Zeitungen bestehen aus Papier. Deshalb gehören sie in die Papiertonne." },
  { name: "📦 Karton", bin: "papier", explain: "Saubere Kartons gehören zum Papiermüll." },
  { name: "📓 Schulheft", bin: "papier", explain: "Ein altes Schulheft besteht hauptsächlich aus Papier und darf in die Papiertonne." },
  { name: "🥤 Plastikflasche", bin: "plastik", explain: "Plastikflaschen sind Verpackungen. Sie gehören in den Gelben Sack oder die Plastiktonne." },
  { name: "🧴 Shampooflasche", bin: "plastik", explain: "Leere Shampooflaschen sind Kunststoffverpackungen und gehören in den Plastikmüll." },
  { name: "🥛 Tetrapack", bin: "plastik", explain: "Ein Tetrapack ist eine Verpackung aus mehreren Materialien. Er gehört in den Gelben Sack." },
  { name: "🍬 Bonbonpapier", bin: "plastik", explain: "Bonbonpapier ist meistens eine Verpackung und kommt in den Gelben Sack." },
  { name: "🥣 sauberer Joghurtbecher", bin: "plastik", explain: "Ein leerer, sauberer Joghurtbecher ist eine Verpackung und gehört in den Plastikmüll." },
  { name: "🍌 Bananenschale", bin: "bio", explain: "Bananenschalen sind organische Abfälle. Sie gehören in den Biomüll." },
  { name: "🍎 Apfelbutzen", bin: "bio", explain: "Apfelreste können verrotten und gehören in den Biomüll." },
  { name: "🥪 altes Pausenbrot", bin: "bio", explain: "Essensreste wie ein altes Pausenbrot gehören meist in den Biomüll." },
  { name: "🍾 Glasflasche", bin: "glas", explain: "Glasflaschen gehören in den Glascontainer oder Glasmüll." },
  { name: "🥒 Gurkenglas", bin: "glas", explain: "Leere Glasverpackungen wie Gurkengläser gehören zum Glasmüll." },
  { name: "👶 Windel", bin: "rest", explain: "Benutzte Windeln können nicht recycelt werden. Sie gehören in den Restmüll." },
  { name: "🧻 Taschentuch", bin: "rest", explain: "Benutzte Taschentücher gehören nicht in die Papiertonne, sondern in den Restmüll." },
  { name: "🍕 Pizzakarton mit Resten", bin: "rest", explain: "Ein fettiger oder verschmutzter Pizzakarton gehört in den Restmüll." }
];

const itemsEl = document.getElementById("items");
const feedback = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const resetBtn = document.getElementById("reset");
let score = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function setFeedback(title, text, type) {
  feedback.className = "feedback " + (type || "");
  feedback.innerHTML = `<strong>${title}</strong><p>${text}</p>`;
}

function render() {
  itemsEl.innerHTML = "";
  score = 0;
  scoreEl.textContent = score;
  setFeedback("Los geht's!", "Ziehe ein Kärtchen auf eine Mülltonne.", "");

  shuffle([...waste]).forEach((w, index) => {
    const div = document.createElement("div");
    div.className = "item";
    div.draggable = true;
    div.id = "item-" + index;
    div.textContent = w.name;
    div.dataset.bin = w.bin;
    div.dataset.explain = w.explain;
    itemsEl.appendChild(div);

    div.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", div.id);
    });
  });
}

document.querySelectorAll(".bin-zone").forEach(zone => {
  zone.addEventListener("dragover", e => {
    e.preventDefault();
    zone.classList.add("over");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("over");
  });

  zone.addEventListener("drop", e => {
    e.preventDefault();
    zone.classList.remove("over");

    const id = e.dataTransfer.getData("text/plain");
    const item = document.getElementById(id);
    if (!item) return;

    if (item.dataset.bin === zone.dataset.bin) {
      score++;
      scoreEl.textContent = score;
      setFeedback("✅ Richtig!", item.dataset.explain, "good");
      item.remove();

      if (score === waste.length) {
        setFeedback("🎉 Geschafft!", "Du hast alle Abfälle richtig sortiert. Du bist ein echter Müll-Detektiv!", "good");
      }
    } else {
      setFeedback(
        "❌ Das ist leider falsch.",
        "Überlege nochmal genau oder suche mit der Kindersuchmaschine fragFINN.",
        "bad"
      );
    }
  });
});

resetBtn.addEventListener("click", render);
render();
