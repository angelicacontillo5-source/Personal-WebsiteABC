// 0. Animated sunset background (shown on every page; edit colors in the SVG below)
document.body.prepend(Object.assign(document.createElement("div"), {
  className: "bg-scene",
  ariaHidden: "true",
  innerHTML: `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#F8F1E7"/><stop offset=".35" stop-color="#F6D6B8"/><stop offset=".65" stop-color="#F4B58D"/><stop offset="1" stop-color="#E98B68"/>
  </linearGradient></defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  <g class="sun"><circle class="glow" cx="800" cy="400" r="170" fill="#F8F1E7" opacity=".55"/><circle cx="800" cy="400" r="85" fill="#C76550"/></g>
  <g class="cloud"><ellipse cx="200" cy="150" rx="130" ry="26" fill="#F8F1E7" opacity=".75"/><ellipse cx="290" cy="128" rx="80" ry="22" fill="#F8F1E7" opacity=".75"/></g>
  <g class="cloud c2"><ellipse cx="700" cy="260" rx="110" ry="20" fill="#F8F1E7" opacity=".6"/><ellipse cx="780" cy="242" rx="65" ry="17" fill="#F8F1E7" opacity=".6"/></g>
  <g class="cloud c3"><ellipse cx="100" cy="70" rx="100" ry="18" fill="#F8F1E7" opacity=".65"/></g>
  <g class="bird" fill="none" stroke="#713F3A" stroke-width="3" stroke-linecap="round"><path d="M0 220 q14 -14 28 0 q14 -14 28 0"/><path d="M60 260 q10 -10 20 0 q10 -10 20 0"/></g>
  <path d="M0 600 Q300 500 640 580 T1280 560 T1600 590 V900 H0Z" fill="#B8B99A"/>
  <path d="M0 700 Q400 620 800 690 T1600 670 V900 H0Z" fill="#929477"/>
  <path d="M0 800 Q500 740 1000 790 T1600 770 V900 H0Z" fill="#7D7960"/>
  <g fill="#713F3A"><path class="tree " d="M132 790 L180 640 L228 790Z M144 730 L180 610 L216 730Z"/><path class="tree t2" d="M265 800 L300 690 L335 800Z M274 756 L300 668 L326 756Z"/><path class="tree t3" d="M602 760 L640 640 L678 760Z M611 712 L640 616 L669 712Z"/><path class="tree t2" d="M935 770 L980 630 L1025 770Z M946 714 L980 602 L1014 714Z"/><path class="tree t3" d="M1249 790 L1300 630 L1351 790Z M1262 726 L1300 598 L1338 726Z"/><path class="tree " d="M1402 800 L1440 680 L1478 800Z M1411 752 L1440 656 L1469 752Z"/><path class="tree t3" d="M28 810 L60 710 L92 810Z M36 770 L60 690 L84 770Z"/></g>
  <rect class="dusk" width="1600" height="900" fill="#713F3A"/>
</svg>`
}));

// 1. Plain DOM: mobile menu, year, greeting
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
document.getElementById("year").textContent = new Date().getFullYear();
const greeting = document.getElementById("greeting");
if (greeting) {
  const h = new Date().getHours();
  greeting.textContent = h < 12 ? "Good morning!" : h < 18 ? "Good afternoon!" : "Good evening!";
}

// 2. Vue picture gallery (starts on a random picture each refresh)
// Replace src with your own files, e.g. "images/pic1.jpg"
const placeholder = (color, text) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="100%" height="100%" fill="${color}"/><text x="50%" y="50%" font-size="40" text-anchor="middle" font-family="sans-serif">${text}</text></svg>`);
if (document.getElementById("gallery")) {
  Vue.createApp({
    data() {
      const photos = [
        { src:"images/appoint.jpg", caption: "Appointment for a School Guidance Counceling using HTML,CSS, JS and Firebase" },
        { src:"images/Bank.jpg", caption: "Basic Banking app using C# " },
        { src:"images/banks.png", caption: "Basic Banking System using JAVA and MYSQL" },
        { src:"images/beady.png", caption: "Jewelry Ordering WebApp using C#" }
      ];
      return { photos, index: Math.floor(Math.random() * photos.length) };
    },
    computed: { current() { return this.photos[this.index]; } },
    methods: {
      next() { this.index = (this.index + 1) % this.photos.length; },
      prev() { this.index = (this.index - 1 + this.photos.length) % this.photos.length; }
    }
  }).mount("#gallery");
}

// 3. Vue guestbook (saved in this browser with localStorage)
if (document.getElementById("guestbook")) {
  Vue.createApp({
    data() {
      let saved = [];
      try { saved = JSON.parse(localStorage.getItem("guestbook")) || []; } catch (e) {}
      return { name: "", message: "", rating: 5, error: "", entries: saved };
    },
    methods: {
      save() { try { localStorage.setItem("guestbook", JSON.stringify(this.entries)); } catch (e) {} },
      add() {
        if (!this.name || !this.message) { this.error = "Enter your name and a message."; return; }
        this.error = "";
        this.entries.unshift({ id: Date.now(), name: this.name, message: this.message, rating: this.rating });
        this.name = ""; this.message = ""; this.rating = 5;
        this.save();
      },
      remove(i) { this.entries.splice(i, 1); this.save(); }
    }
  }).mount("#guestbook");
}

const greetings = [
    "Hi",
    "Hola",
    "Bonjour",
    "こんにちは",
    "안녕",
    "你好",
    "Ciao",
    "Hallo",
    "Olá",
    "สวัสดី",
    "Привет",
    "Namaste"
];

const greetingElement = document.getElementById("greeting-language");

let index = 0;
let shuffleCount = 0;

const shuffle = setInterval(() => {
    greetingElement.textContent = greetings[index];

    index = (index + 1) % greetings.length;
    shuffleCount++;

    // Stop after 3 seconds
    if (shuffleCount >= 15) {
        clearInterval(shuffle);
        greetingElement.textContent = "Mabuhay";
    }

}, 100);

(function () {
    const tabButtons = document.querySelectorAll('#homeGallery .tab-btn');
    const items = document.querySelectorAll('#bentoGrid .bento-item');
    const lightbox = document.getElementById('photoLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    // Category Filter
    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const filter = btn.dataset.filter;
        items.forEach((item) => {
          const matches = filter === 'all' || item.dataset.category === filter;
          item.classList.toggle('is-hidden', !matches);
        });
      });
    });

    // Lightbox Click Preview
    items.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const caption = item.querySelector('figcaption');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption ? caption.textContent : img.alt;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  })();
