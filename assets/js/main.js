// The five bugs, with their report in French and English.
const bugs = {
  typo: ['Faute de frappe : « panire » au lieu de « panier ».', 'Typo: "crat" instead of "cart".', 'Mineur', 'Minor'],
  pic: ["Mauvaise image : une plante à la place d'une lampe.", 'Wrong picture: a plant instead of a lamp.', 'Majeur', 'Major'],
  neg: ["Prix négatif : la boutique paierait le client.", 'Negative price: the shop would pay the customer.', 'Critique', 'Critical'],
  sum: ['Total faux : 12 + 16 font 28, pas 82.', 'Wrong total: 12 + 16 makes 28, not 82.', 'Critique', 'Critical'],
  date: ["Date impossible : le 31 février n'existe pas.", 'Impossible date: 31 February does not exist.', 'Majeur', 'Major'],
};
const text = {
  start: ['Cliquez sur ce qui vous semble faux.', 'Click anything that looks wrong.'],
  ok: ['Ici, tout va bien. Continuez à chercher.', 'This part works. Keep looking.'],
  found: ['Trouvé ! Votre rapport est ci-dessous.', 'Found it! Your report is below.'],
  win: ["5 sur 5 : vous avez l'œil d'une testeuse. Imaginez à deux !", "5 out of 5: you have a tester's eye. Imagine the two of us!"],
  shown: ["Les voici tous les cinq. En QA, c'est mon travail de les voir en premier.", 'Here are all five. In QA, seeing them first is my job.'],
};
const $ = (id) => document.getElementById(id);
const two = ([fr, en]) => `<span lang="fr">${fr}</span><span lang="en">${en}</span>`;
// Restart a CSS animation class, even if it is already on the element.
const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
const say = (key) => { $('say').innerHTML = two(text[key]); replay($('say'), 'pop'); };
const targets = document.querySelectorAll('.shop .t');
let found = new Set();

function mark(id) {
  found.add(id);
  document.querySelector(`[data-b="${id}"]`).classList.add('hit');
  const [fr, en, sevFr, sevEn] = bugs[id];
  $('log').insertAdjacentHTML('beforeend', `<li><b>${two([sevFr, sevEn])}</b> ${two([fr, en])}</li>`);
  $('n').textContent = found.size;
  replay($('n').parentElement, 'bump');
  if (found.size === 5) { $('shop').classList.add('done'); $('show').hidden = true; $('again').hidden = false; }
}

// Confetti in the site's colours, bursting from where the stamp lands.
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { left, top, width, height } = $('shop').getBoundingClientRect();
  const colors = ['#ffd84d', '#cf2340', '#17414b', '#2f7f92', '#3c8a5c'];
  const layer = document.createElement('div');
  layer.className = 'confetti';
  for (let i = 0; i < 80; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${left + width / 2}px;top:${top + height * 0.44}px;background:${colors[i % colors.length]}`;
    layer.append(p);
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6; // mostly upwards
    const v = 150 + Math.random() * 300;
    const x = Math.cos(a) * v, y = Math.sin(a) * v, r = (Math.random() - 0.5) * 1440;
    p.animate([
      { transform: 'translate(0, 0)', opacity: 1, easing: 'cubic-bezier(.15,.7,.3,1)' },
      { transform: `translate(${x}px, ${y}px) rotate(${r / 3}deg)`, opacity: 1, offset: 0.3, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${x * 1.4}px, ${y + 500}px) rotate(${r}deg)`, opacity: 0 },
    ], { duration: 1800 + Math.random() * 900, fill: 'forwards' });
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 3000);
}

// A real win (not "Show the bugs"): the stamp lands, the shop takes the hit, confetti flies.
function win() {
  say('win');
  $('shop').classList.add('won');
  setTimeout(confetti, 250);
}

targets.forEach((el) => el.addEventListener('click', () => {
  if (found.size === 5) return;
  const id = el.dataset.b;
  if (!id) return say('ok');
  if (found.has(id)) return;
  mark(id);
  if (found.size === 5) win(); else say('found');
}));
$('show').addEventListener('click', () => {
  Object.keys(bugs).filter((id) => !found.has(id)).forEach(mark);
  say('shown');
  $('again').focus();
});
$('again').addEventListener('click', () => {
  found = new Set();
  targets.forEach((el) => el.classList.remove('hit'));
  $('log').innerHTML = ''; $('n').textContent = 0;
  $('shop').classList.remove('done', 'won'); $('show').hidden = false; $('again').hidden = true;
  say('start'); targets[0].focus();
});

// Hide the photo if GitHub can't serve it (it may have failed before this script ran).
const photo = document.querySelector('.who img');
if (photo.complete && !photo.naturalWidth) photo.remove();
else photo.addEventListener('error', () => photo.remove());

function setLang(l) {
  document.documentElement.lang = l;
  document.documentElement.dataset.l = l;
  document.title = l === 'fr' ? 'Bhoomika Ramphul, ingénieure QA logiciel' : 'Bhoomika Ramphul, Software QA Engineer';
}
// French by default; English only if the visitor picked it with the button.
// ('lang-choice' replaces the old 'lang' key, which was saved on every visit from the browser language.)
$('lang').addEventListener('click', () => {
  const l = document.documentElement.dataset.l === 'fr' ? 'en' : 'fr';
  setLang(l);
  try { localStorage.setItem('lang-choice', l); } catch {}
});
let saved; try { saved = localStorage.getItem('lang-choice'); } catch {}
setLang(saved === 'en' ? 'en' : 'fr');
say('start');
