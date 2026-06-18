<script>
const questions = [
{
q: "¿Cómo es tu hogar?",
opts: [
{ text: "Departamento pequeño", scores: { perro: 1, gato: 3, loro: 2 } },
{ text: "Casa con patio", scores: { perro: 3, gato: 2, loro: 1 } },
{ text: "Campo o espacio abierto", scores: { perro: 3, gato: 1, loro: 1 } }
]
},
{
q: "¿Cuánto tiempo libre tienes?",
opts: [
{ text: "Mucho tiempo (paseos largos)", scores: { perro: 3, gato: 1, loro: 1 } },
{ text: "Moderado (salidas diarias)", scores: { perro: 2, gato: 2, loro: 2 } },
{ text: "Poco tiempo (juegos en casa)", scores: { perro: 1, gato: 3, loro: 2 } }
]
},
{
q: "¿Vives con niños o ancianos?",
opts: [
{ text: "Sí, niños pequeños", scores: { perro: 3, gato: 1, loro: 2 } },
{ text: "Sí, personas mayores", scores: { perro: 1, gato: 3, loro: 2 } },
{ text: "Solo adultos", scores: { perro: 2, gato: 2, loro: 2 } }
]
}
];

const breeds = {
perro: [
{ name: "Labrador", emoji: "🐕", desc: "Amigable, enérgico y excelente con niños", img: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?w=300&h=300&fit=crop" },
{ name: "Pastor Alemán", emoji: "🐕‍🦺", desc: "Leal, protector e inteligente", img: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=300&h=300&fit=crop" },
{ name: "Bulldog", emoji: "🐶", desc: "Tranquilo, cariñoso y de bajo mantenimiento", img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=300&h=300&fit=crop" },
{ name: "Poodle", emoji: "🐩", desc: "Inteligente, juguetón e hipoalergénico", img: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=300&h=300&fit=crop" },
{ name: "Chihuahua", emoji: "🐕", desc: "Pequeño, valiente y muy leal", img: "https://images.unsplash.com/photo-1583337130417-3346a1be1e12?w=300&h=300&fit=crop" }
],
gato: [
{ name: "Persa", emoji: "🐈", desc: "Tranquilo, mimoso y de pelaje hermoso", img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=300&h=300&fit=crop" },
{ name: "Siamés", emoji: "🐱", desc: "Sociable, vocal y muy cariñoso", img: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=300&h=300&fit=crop" },
{ name: "Bengalí", emoji: "🐆", desc: "Activo, curioso y de aspecto salvaje", img: "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=300&h=300&fit=crop" },
{ name: "Maine Coon", emoji: "🦁", desc: "Gentil, grande y de corazón noble", img: "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=300&h=300&fit=crop" },
{ name: "Sphynx", emoji: "🐱", desc: "Afectuoso, único y de personalidad fuerte", img: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop" }
],
loro: [
{ name: "Cacatúa", emoji: "🦜", desc: "Carismática, ruidosa y muy inteligente", img: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=300&h=300&fit=crop" },
{ name: "Agapornis", emoji: "🐦", desc: "Pequeño, amoroso y de colores vibrantes", img: "https://images.unsplash.com/photo-1599508704516-3e2d87f7e3c8?w=300&h=300&fit=crop" },
{ name: "Ninfa", emoji: "🐤", desc: "Tranquila, silbadora y muy dulce", img: "https://images.unsplash.com/photo-1555169062-013468b47731?w=300&h=300&fit=crop" },
{ name: "Amazona", emoji: "🦜", desc: "Hablador, sociable y de plumas verdes", img: "https://images.unsplash.com/photo-1587614203459-7dbe3a1d1f57?w=300&h=300&fit=crop" },
{ name: "Periquito", emoji: "🐦", desc: "Colorido, alegre y fácil de cuidar", img: "https://images.unsplash.com/photo-1592165885417-de8b7a0a8f37?w=300&h=300&fit=crop" }
]
};

const curiosities = [
"🐕 Los perros pueden entender hasta 250 palabras y gestos, ¡como un niño de 2 años!",
"🐈 Los gatos pasan el 70% de su vida durmiendo, ¡son unos dormilones!",
"🦜 Los loros pueden vivir hasta 80 años, ¡son compañeros de por vida!",
"🐕 Un perro rescatista llamado Balto salvó a todo un pueblo llevando medicinas en 1925.",
"🐈 Una gatita llamada Scarlett entró 5 veces a un incendio para salvar a sus gatitos.",
"🐕 Los perros detectan enfermedades como cáncer y diabetes con su olfato.",
"🦜 Los loros tienen una memoria excepcional y pueden recordar cosas por décadas.",
"🐈 El ronroneo de los gatos tiene propiedades curativas y reduce el estrés.",
"🐕 Los perros sueñan como los humanos y pueden tener pesadillas.",
"🐈 Los gatos usan sus bigotes para medir si caben en espacios estrechos.",
"🦜 Algunos loros pueden aprender más de 100 palabras y usarlas en contexto.",
"🐕 Un perro llamado Hachikō esperó a su dueño en la estación por 9 años.",
"🐈 Los gatos tienen 32 músculos en cada oreja y pueden rotarlas 180 grados.",
"🐕 La huella de la nariz de un perro es tan única como la huella dactilar humana.",
"🦜 Los loros se alimentan con las patas, ¡son zurdos o diestros!",
"🐈 Un grupo de gatos se llama 'clowder' y uno de gatitos 'kindle'.",
"🐕 Los perros bostezan contagiosamente, igual que los humanos."
];

let currentStep = 1;
const totalSteps = 3;
let userScores = { perro: 0, gato: 0, loro: 0 };
let selectedAnswers = [];

document.querySelectorAll('.test-opt').forEach(btn => {
btn.addEventListener('click', function() {
const step = parseInt(this.dataset.step);
const idx = parseInt(this.dataset.idx);
handleAnswer(step, idx);
});
});

function handleAnswer(step, idx) {
const q = questions[step - 1];
const opt = q.opts[idx];
selectedAnswers[step - 1] = idx;

if (step === 1 || step === 2) {
nextStep();
} else {
finishTest();
}
}

function nextStep() {
const prevIdx = currentStep - 1;
if (prevIdx >= 0 && prevIdx < questions.length) {
const prevQ = questions[prevIdx];
if (selectedAnswers[prevIdx] !== undefined) {
Object.keys(prevQ.opts[selectedAnswers[prevIdx]].scores).forEach(key => {
userScores[key] += prevQ.opts[selectedAnswers[prevIdx]].scores[key];
});
}
}

currentStep++;
const content = document.getElementById('step-content');
const progressBar = document.getElementById('test-progress');

content.style.opacity = '0';
content.style.transform = 'translateX(-20px)';

setTimeout(() => {
if (currentStep <= totalSteps) {
const q = questions[currentStep - 1];
content.innerHTML = `
<div class="test-step space-y-6">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold">${currentStep}</div>
<h3 class="font-headline-md text-headline-md">${q.q}</h3>
</div>
<div class="grid grid-cols-1 gap-3">
${q.opts.map((opt, i) => `
<button class="test-opt w-full p-4 rounded-lg bg-surface-container-high text-left font-body-lg hover:bg-primary-fixed transition-colors" data-step="${currentStep}" data-idx="${i}">${opt.text}</button>
`).join('')}
</div>
</div>
`;
document.querySelectorAll('.test-opt').forEach(btn => {
btn.addEventListener('click', function() {
const s = parseInt(this.dataset.step);
const i = parseInt(this.dataset.idx);
handleAnswer(s, i);
});
});
}
content.style.opacity = '1';
content.style.transform = 'translateX(0)';
progressBar.style.width = `${(currentStep / totalSteps) * 100}%`;
}, 300);
}

function finishTest() {
const prevIdx = currentStep - 1;
const prevQ = questions[prevIdx];
if (selectedAnswers[prevIdx] !== undefined) {
Object.keys(prevQ.opts[selectedAnswers[prevIdx]].scores).forEach(key => {
userScores[key] += prevQ.opts[selectedAnswers[prevIdx]].scores[key];
});
}

const progressBar = document.getElementById('test-progress');
progressBar.style.width = '100%';

const content = document.getElementById('step-content');
content.style.opacity = '0';
content.style.transform = 'translateX(-20px)';

setTimeout(() => {
content.innerHTML = `
<div class="text-center py-4">
<div class="animate-bounce mb-4 text-primary"><span class="material-symbols-outlined text-7xl">celebration</span></div>
<p class="font-headline-md text-headline-md text-primary">¡Encuesta completada!</p>
<p class="text-on-surface-variant mt-2">Calculando tu mascota ideal...</p>
</div>
`;
content.style.opacity = '1';
content.style.transform = 'translateX(0)';
showResults();
}, 500);
}

function showResults() {
setTimeout(() => {
const sorted = Object.entries(userScores).sort((a, b) => b[1] - a[1]);
const maxScore = sorted[0][1];
const winners = sorted.filter(([_, s]) => s === maxScore).map(([k]) => k);

const labels = { perro: "Perrito 🐕", gato: "Gatito 🐈", loro: "Lorito 🦜" };
const icons = { perro: "🐕", gato: "🐈", loro: "🦜" };

const resultsSection = document.getElementById('results-section');
resultsSection.classList.remove('hidden-section');
resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

const tabsContainer = document.getElementById('result-tabs');
tabsContainer.innerHTML = winners.map((type, i) => `
<button onclick="showBreedTab('${type}')" class="result-tab px-6 py-3 rounded-full font-headline-md ${i === 0 ? 'active' : ''} bg-surface-container-high">${labels[type]} <span class="text-sm">(${userScores[type]} pts)</span></button>
`).join('');

const winnerType = winners[0];
showBreedTab(winnerType);
}, 800);
}

function showBreedTab(type) {
document.querySelectorAll('.result-tab').forEach(t => t.classList.remove('active'));
document.querySelectorAll('.result-tab').forEach(t => {
if (t.textContent.includes({ perro: "Perrito", gato: "Gatito", loro: "Lorito" }[type]) || 
t.textContent.includes(type === 'perro' ? 'Perrito' : type === 'gato' ? 'Gatito' : 'Lorito')) {
t.classList.add('active');
}
});

const container = document.getElementById('result-content');
const breedList = breeds[type];
container.innerHTML = `
<p class="font-body-md text-on-surface-variant mb-6">Has sido emparejado con <strong class="text-primary">${type === 'perro' ? 'Perritos' : type === 'gato' ? 'Gatitos' : 'Loritos'}</strong>! Estas son las razas recomendadas para ti:</p>
<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
${breedList.map(b => `
<div class="breed-card glass-card rounded-xl p-3 text-center cursor-pointer" onclick="openAdoptModal()">
<div class="w-full aspect-square rounded-lg overflow-hidden mb-3 shadow-inner bg-gradient-to-br ${b.color}">
<img alt="${b.name}" class="w-full h-full object-cover" src="${b.img}" loading="lazy" onerror="this.outerHTML='<span class=\\'text-6xl flex items-center justify-center w-full h-full\\'>${b.emoji}</span>'"/>
</div>
<h4 class="font-headline-md text-headline-md text-sm">${b.name}</h4>
<p class="text-on-surface-variant text-xs mt-1">${b.desc}</p>
<button onclick="event.stopPropagation(); openAdoptModal()" class="mt-3 w-full py-2 bg-primary text-on-primary text-sm rounded-lg squish-btn">Adoptar</button>
</div>
`).join('')}
</div>
`;

document.querySelectorAll('.result-tab').forEach(t => {
if (t.textContent.includes(type === 'perro' ? 'Perrito' : type === 'gato' ? 'Gatito' : 'Lorito')) {
t.classList.add('active');
} else {
t.classList.remove('active');
}
});
}

function openAdoptModal() {
document.getElementById('adoptModal').classList.add('active');
document.body.style.overflow = 'hidden';
}

function closeModal(id) {
document.getElementById(id).classList.remove('active');
document.body.style.overflow = '';
}

function handleAdopt(e) {
e.preventDefault();
const form = document.getElementById('adoptForm');
const msg = document.getElementById('adopt-msg');
const formData = new FormData(form);
let valid = true;

form.querySelectorAll('[required]').forEach(f => {
if (!f.value.trim()) valid = false;
});

if (valid) {
msg.innerHTML = '<span class="text-green-600">✅ ¡Exitoso! Ahora ven al centro principal por tu mascota que ya quiere verte!!</span>';
msg.className = 'mt-4 text-center font-body-md font-bold';
form.reset();
setTimeout(() => {
closeModal('adoptModal');
msg.innerHTML = '';
}, 5000);
} else {
msg.innerHTML = '<span class="text-orange-500">🤔 ¿Seguro que quieres adoptar a uno? Completa todos los campos.</span>';
msg.className = 'mt-4 text-center font-body-md font-bold';
}
}

function openContactModal() {
document.getElementById('contactModal').classList.add('active');
document.body.style.overflow = 'hidden';
}

function scrollToSection(id) {
document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active-nav'));
const btn = document.querySelector(`.nav-btn[data-section="${id}"]`);
if (btn) btn.classList.add('active-nav');

if (id === 'home') {
window.scrollTo({ top: 0, behavior: 'smooth' });
} else {
document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}
}

function submitNewsletter() {
const input = document.getElementById('newsletter-email');
const msg = document.getElementById('newsletter-msg');
if (input.value.trim() && input.value.includes('@')) {
msg.innerHTML = '🐾 ¡Gracias por unirte a nuestra familia! Te enviaremos noticias muy pronto.';
input.value = '';
} else {
msg.innerHTML = '✉️ Por favor ingresa un correo válido.';
}
setTimeout(() => { msg.innerHTML = ''; }, 4000);
}

function showCuriosity() {
const popup = document.getElementById('curiosityPopup');
const text = document.getElementById('curiosity-text');
const random = curiosities[Math.floor(Math.random() * curiosities.length)];
text.textContent = random;
popup.classList.add('show');

setTimeout(() => {
popup.classList.remove('show');
}, 15000);
}

function closeCuriosity() {
document.getElementById('curiosityPopup').classList.remove('show');
}

function resetTest() {
currentStep = 1;
userScores = { perro: 0, gato: 0, loro: 0 };
selectedAnswers = [];
document.getElementById('results-section').classList.add('hidden-section');
const content = document.getElementById('step-content');
const progressBar = document.getElementById('test-progress');
content.innerHTML = `
<div class="test-step space-y-6" data-step="1">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold">1</div>
<h3 class="font-headline-md text-headline-md">¿Cómo es tu hogar?</h3>
</div>
<div class="grid grid-cols-1 gap-3">
<button class="test-opt w-full p-4 rounded-lg bg-surface-container-high text-left font-body-lg hover:bg-primary-fixed transition-colors" data-step="1" data-idx="0">Departamento pequeño</button>
<button class="test-opt w-full p-4 rounded-lg bg-surface-container-high text-left font-body-lg hover:bg-primary-fixed transition-colors" data-step="1" data-idx="1">Casa con patio</button>
<button class="test-opt w-full p-4 rounded-lg bg-surface-container-high text-left font-body-lg hover:bg-primary-fixed transition-colors" data-step="1" data-idx="2">Campo o espacio abierto</button>
</div>
</div>
`;
progressBar.style.width = '33%';
document.querySelectorAll('.test-opt').forEach(btn => {
btn.addEventListener('click', function() {
const s = parseInt(this.dataset.step);
const i = parseInt(this.dataset.idx);
handleAnswer(s, i);
});
});
window.scrollTo({ top: document.getElementById('test').offsetTop - 100, behavior: 'smooth' });
}

setInterval(showCuriosity, 180000); // 3 minutes

document.addEventListener('click', (e) => {
if (e.target.classList.contains('modal-overlay')) {
e.target.classList.remove('active');
document.body.style.overflow = '';
}
});

document.addEventListener('click', (e) => {
createPaw(e.clientX, e.clientY);
});
document.addEventListener('touchstart', (e) => {
createPaw(e.touches[0].clientX, e.touches[0].clientY);
});

function createPaw(x, y) {
const paw = document.createElement('span');
paw.className = 'material-symbols-outlined paw-print';
paw.textContent = 'pets';
paw.style.left = (x - 16) + 'px';
paw.style.top = (y - 16) + 'px';
paw.style.transform = `rotate(${Math.random() * 360}deg)`;
document.body.appendChild(paw);
setTimeout(() => { paw.remove(); }, 1500);
}

window.addEventListener('scroll', () => {
const scrolled = window.pageYOffset;
const heroImage = document.getElementById('hero-parallax');
if(heroImage) {
heroImage.style.transform = `scale(1.1) translateY(${scrolled * 0.4}px)`;
}
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
const rect = counter.getBoundingClientRect();
if(rect.top < window.innerHeight && !counter.classList.contains('counted')) {
animateCounter(counter);
counter.classList.add('counted');
}
});
const reveals = document.querySelectorAll('.reveal');
reveals.forEach(reveal => {
const windowHeight = window.innerHeight;
const revealTop = reveal.getBoundingClientRect().top;
const revealPoint = 150;
if(revealTop < windowHeight - revealPoint) {
reveal.classList.add('active');
}
});
});

function animateCounter(counter) {
const target = parseInt(counter.getAttribute('data-target'));
let count = 0;
const speed = target / 50;
const update = () => {
if(count < target) {
count += speed;
counter.innerText = Math.floor(count).toLocaleString();
setTimeout(update, 20);
} else {
counter.innerText = target.toLocaleString();
}
}
update();
}

window.addEventListener('scroll', () => {
const sections = ['home', 'catalog', 'test', 'stories'];
let current = 'home';
sections.forEach(id => {
const el = document.getElementById(id);
if (el) {
const rect = el.getBoundingClientRect();
if (rect.top <= 200) current = id;
}
});
document.querySelectorAll('.nav-btn').forEach(b => {
b.classList.toggle('active-nav', b.dataset.section === current);
});
});

window.dispatchEvent(new Event('scroll'));

setTimeout(showCuriosity, 5000);
</script>
</body>
