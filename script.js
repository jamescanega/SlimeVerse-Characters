const characters = [
  {name:"Rimuru Tempest",image:"characters/rimuru-tempest.webp",aura:"#65eaff",group:"Tempest",role:"Leader of the Jura Tempest Federation",description:"A former human reincarnated as a slime. Rimuru builds a nation where different races can live together and leads with kindness, strategy, and remarkable power.",color:"",initials:"RT"},
  {name:"Benimaru",image:"characters/benimaru.webp",aura:"#ff744d",group:"Tempest",role:"Military commander of Tempest",description:"A skilled and dependable ogre who becomes one of Rimuru's most trusted leaders and commands Tempest's forces.",color:"gold",initials:"BE"},
  {name:"Shuna",image:"characters/shuna.webp",aura:"#ff9bd5",group:"Tempest",role:"Princess and cultural adviser",description:"Benimaru's younger sister. Shuna is thoughtful, talented in magic, and helps manage many important parts of life in Tempest.",color:"purple",initials:"SH"},
  {name:"Shion",image:"characters/shion.webp",aura:"#c78cff",group:"Tempest",role:"Rimuru's secretary and bodyguard",description:"A powerful and energetic member of Rimuru's inner circle. Shion is fiercely loyal and never hesitates to protect her friends.",color:"purple",initials:"SI"},
  {name:"Souei",image:"characters/souei.webp",aura:"#62a9ff",group:"Tempest",role:"Intelligence and reconnaissance",description:"A calm, observant fighter who handles information gathering and covert missions for the Jura Tempest Federation.",color:"blue",initials:"SO"},
  {name:"Hakurou",image:"characters/hakurou.webp",aura:"#f6dc8a",group:"Tempest",role:"Swordsmanship instructor",description:"An experienced swordsman who trains Tempest's warriors and shares his knowledge with the younger generation.",color:"gold",initials:"HA"},
  {name:"Gobta",image:"characters/gobta.webp",aura:"#a8e66e",group:"Tempest",role:"Goblin rider",description:"A cheerful goblin who grows through experience and becomes a surprisingly capable member of Tempest's team.",color:"",initials:"GO"},
  {name:"Ranga",image:"characters/ranga.webp",aura:"#68baff",group:"Tempest",role:"Rimuru's loyal partner",description:"A loyal direwolf who serves Rimuru and can use powerful storm-based abilities.",color:"blue",initials:"RA"},
  {name:"Veldora Tempest",image:"characters/veldora-tempest.webp",aura:"#50d7ff",group:"Other",role:"Storm Dragon",description:"A legendary dragon who becomes Rimuru's friend. His huge personality is matched by his extraordinary power.",color:"blue",initials:"VT"},
  {name:"Milim Nava",image:"characters/milim-nava.webp",aura:"#ff75c8",group:"Other",role:"Demon Lord",description:"One of the oldest and strongest Demon Lords. Milim is playful and energetic, but her strength is immense.",color:"purple",initials:"MN"},
  {name:"Hinata Sakaguchi",image:"characters/hinata-sakaguchi.webp",aura:"#fff0a0",group:"Other",role:"Leader of the Holy Knights",description:"A highly skilled fighter known for her discipline, intelligence, and strong sense of responsibility.",color:"gold",initials:"HS"},
  {name:"Ramiris",image:"characters/ramiris.webp",aura:"#d4a0ff",group:"Other",role:"Demon Lord and Labyrinth master",description:"A small but important Demon Lord who becomes involved in Tempest's plans and helps oversee its labyrinth.",color:"purple",initials:"RA"},
  {name:"Diablo",image:"characters/diablo.webp",aura:"#d58aff",group:"Demon",role:"Primordial Black",description:"A powerful primordial demon who becomes devoted to serving Rimuru. He is composed, clever, and formidable.",color:"",initials:"DI"},
  {name:"Testarossa",image:"characters/testarossa.webp",aura:"#ff9aa8",group:"Demon",role:"Primordial White",description:"A refined and powerful primordial demon who joins Rimuru's forces and takes on important diplomatic duties.",color:"purple",initials:"TE"},
  {name:"Carrera",image:"characters/carrera.webp",aura:"#ffd45f",group:"Demon",role:"Primordial Yellow",description:"A confident primordial demon with tremendous destructive power who becomes part of Rimuru's growing team.",color:"gold",initials:"CA"},
  {name:"Ultima",image:"characters/ultima.webp",aura:"#c48cff",group:"Demon",role:"Primordial Violet",description:"A playful yet dangerous primordial demon who serves Rimuru and is known for her unusual personality.",color:"purple",initials:"UL"}
];

const grid = document.getElementById("characterGrid");
const search = document.getElementById("searchInput");
const filter = document.getElementById("groupFilter");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");
const dialog = document.getElementById("characterDialog");

function renderCharacters() {
  const term = search.value.trim().toLowerCase();
  const group = filter.value;
  const visible = characters.filter(character =>
    (group === "all" || character.group === group) &&
    `${character.name} ${character.role} ${character.group}`.toLowerCase().includes(term)
  );

  grid.innerHTML = visible.map(character => `
    <button class="character-card" type="button" data-name="${character.name}">
      <div class="portrait-wrap" style="--aura:${character.aura}">
        <img class="character-image is-visible" src="${character.image}" alt="${character.name}" loading="lazy">
        <span class="portrait-shade"></span>
        <span class="aura-spark spark-a">✦</span>
        <span class="aura-spark spark-b">✧</span>
      </div>
      <span class="card-meta">${character.group === "Tempest" ? "Jura Tempest" : character.group === "Demon" ? "Primordial demon" : "Other character"}</span>
      <h3>${character.name}</h3>
      <p>${character.role}</p>
    </button>
  `).join("");

  count.textContent = `Showing ${visible.length} of ${characters.length} characters`;
  empty.hidden = visible.length !== 0;

}

grid.addEventListener("click", event => {
  const card = event.target.closest(".character-card");
  if (!card) return;
  const character = characters.find(item => item.name === card.dataset.name);
  if (!character) return;
  document.getElementById("dialogAvatar").innerHTML = `<img src="${character.image}" alt="${character.name}">`;
  document.getElementById("dialogAvatar").style.setProperty("--aura", character.aura);
  document.getElementById("dialogGroup").textContent = character.group === "Tempest" ? "JURA TEMPEST" : character.group.toUpperCase();
  document.getElementById("dialogName").textContent = character.name;
  document.getElementById("dialogDescription").textContent = character.description;
  dialog.showModal();
});

document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
search.addEventListener("input", renderCharacters);
filter.addEventListener("change", renderCharacters);
renderCharacters();
