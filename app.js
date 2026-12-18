const entries = [
  {
    name: "Goatman of the Trestle",
    aka: "the thing under the Pope Lick style trestle",
    region: "local",
    summary: "Tall, hooved, and fond of standing on the tracks. Only ever seen from the train station side.",
    sighting: "I was on the platform after dark, and the air smelled like wet hay and a bad decision. Something whistled back at the crossing bell.",
    notes: "Folklore says a goat-legged figure lives near the trestle and makes trains slow down. I have never been on a train that slowed down for a goat, but I have been on one that slowed down for a cow. Close enough to keep a notebook page for."
  },
  {
    name: "Red-Eyed Tree Thing",
    aka: "the winged shape in the night pines",
    region: "local",
    summary: "Large, winged, and quiet until it is not. Two red eyes that do not blink in the same rhythm as anything else.",
    sighting: "It watched me from the top of a pine while I was fixing the antenna. I waved. It did not wave back. That is fair, honestly. I would not wave back either.",
    notes: "Sightings like this show up in all sorts of places. I am not going to name any sacred bird traditions here. If a being has deep roots in a living culture, I keep my sketches to myself and just say I saw a shape in the trees."
  },
  {
    name: "Skunk Ape",
    aka: "the swamp walker of the Florida panhandle",
    region: "gulf",
    summary: "Hairy, tall, smells like rotten eggs and skunk, and walks like it owns the boardwalk.",
    sighting: "I did not see one, but I smelled one while I was walking the marsh path with my tail up. Very strong. Very offended by my shoes.",
    notes: "Florida swamp stories go way back. Hikers in the Everglades and the Panhandle have told versions of this one for decades. Field guide rule: when the smell arrives before the creature, you should leave."
  },
  {
    name: "Gulf Serpent",
    aka: "the long dark thing off the sandbar",
    region: "gulf",
    summary: "A long, dark, humped shape seen far out past the sandbars. Gone before anyone grabs a camera.",
    sighting: "Late afternoon, from the end of the pier. Something rolled under the water in a long curve and left a ring of calm water behind. I still have not caught a second look.",
    notes: "Lots of bays and inlets along the Gulf have sea monster tales, many of them tied to big fish, rays, or a surge of wind on the water. I keep it on the list because I want to be sure."
  },
  {
    name: "Jersey Devil Cousin",
    aka: "the winged hopper from the cypress edge",
    region: "world",
    summary: "A hoofed, winged cryptid from the Pine Barrens folklore, and a distant cousin in my notebook.",
    sighting: "No sighting. Just a folklore comparison. A very loud shriek from the cypress edge, and then nothing. The Pine Barrens devil has been an old story for centuries, and I respect it.",
    notes: "The Jersey Devil legend comes from New Jersey, and it has its own long history of tales and town pride. I just like comparing wings."
  },
  {
    name: "Mapinguari",
    aka: "the one-eyed forest giant of the Amazon",
    region: "world",
    summary: "A large, shaggy forest creature from Amazonian folklore, said to have one eye in its belly and a strong smell.",
    sighting: "Not mine. I read about it at the library. The stories are old and come from communities who know the forest far better than I do, so I write them down with care.",
    notes: "Stories like the mapinguari come from Indigenous and river communities. I want to tell them as stories, not as a hunt. If you want the real history, look for local sources."
  },
  {
    name: "Yowie",
    aka: "the shaggy bush walker from Australia",
    region: "world",
    summary: "An Australian bush cryptid, a hairy hominid said to wander the outback at night.",
    sighting: "Second-hand, from a postcard sent by a friend who swears the shape in the photo is a kangaroo. I am keeping my doubts in the margin.",
    notes: "Yowie stories are told across many regions of Australia. They show up in books, in campfire tales, and on signs in small towns."
  }
];

const notes = [
  { date: "Sunday", text: "Gull breeze line for Sunday. Drew it on the back of a bait receipt." },
  { date: "This week", text: "Added pine line and grass edge sketches, plus a rocket trail doodle. The rocket is not to scale. Neither am I." },
  { date: "Tuesday", text: "Sketched the neon reflection in coffee. Backward and wobbling. Seems right." },
  { date: "Trail cam", text: "Trail camera placement at the path edge, aimed at the pine gap." },
  { date: "Trail cam", text: "Added pine needle counts beside the gap sketch. 214 needles. Recounting Sunday." }
];

const entriesEl = document.getElementById("entries");
const notesEl = document.getElementById("notes");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");
let lastFocus = null;

const regionLabel = {
  local: ["Hollow Local", "tag-local"],
  gulf: ["Gulf and Coast", "tag-gulf"],
  world: ["Around the World", "tag-world"]
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderEntries(filter) {
  entriesEl.innerHTML = "";
  entries
    .filter(e => filter === "all" || e.region === filter)
    .forEach((e, i) => {
      const [label, cls] = regionLabel[e.region];
      const btn = document.createElement("button");
      btn.className = "card";
      btn.type = "button";
      btn.dataset.index = entries.indexOf(e);
      btn.innerHTML = `
        <span class="tag ${cls}">${esc(label)}</span>
        <h3>${esc(e.name)}</h3>
        <p class="aka">${esc(e.aka)}</p>
        <p>${esc(e.summary)}</p>`;
      entriesEl.appendChild(btn);
    });
}

function openModal(index) {
  const e = entries[index];
  const [label, cls] = regionLabel[e.region];
  lastFocus = document.activeElement;
  modalBody.innerHTML = `
    <span class="tag ${cls}">${esc(label)}</span>
    <h3 id="modal-title">${esc(e.name)}</h3>
    <p class="hint">${esc(e.aka)}</p>
    <div class="field"><strong>SUMMARY</strong>${esc(e.summary)}</div>
    <div class="field"><strong>FIELD REPORT</strong>${esc(e.sighting)}</div>
    <div class="field"><strong>NOTES</strong>${esc(e.notes)}</div>`;
  modal.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
  if (lastFocus) lastFocus.focus();
}

function renderNotes() {
  notesEl.innerHTML = notes.map(n =>
    `<li><time>${esc(n.date)}</time>${esc(n.text)}</li>`
  ).join("");
}

let currentFilter = "all";

document.querySelector(".filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === btn));
  renderEntries(currentFilter);
});

entriesEl.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (card) openModal(Number(card.dataset.index));
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

renderEntries("all");
renderNotes();
