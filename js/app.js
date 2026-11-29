import { createApp } from 'vue';
import education from './../data/education';
import projects from './../data/projects';
import workExperience from '../data/work_experience';
import '@fontsource/raleway/400.css';
import '@fontsource/raleway/800.css';
import '@fontsource/raleway/900.css';
import '@fontsource/roboto/300.css';
import './../css/style.css';

const LEGAL_HASH = "#imprint";

// Assembled at runtime so the address never appears as plain text in the HTML or bundle (basic spam protection).
const EMAIL = ["gro.xobliam", "inotacnailuj"].map((part) => [...part].reverse().join("")).reverse().join("@");

const removeNoPreloadTransitionClasses = () => {
  const npt = "no-preload-transition";
  const elements = document.getElementsByClassName(npt);
  Array.from(elements).forEach((e) => e.classList.remove(npt));
};

const app = createApp({
  data() {
    return {
      education,
      workExperience,
      projects,
      showProjects: false,
      email: EMAIL,
      h1Background: "blue"
    };
  },
  methods: {
    setH1Background(color) {
      this.h1Background = color;
    },
    getCurrentYear() {
      return new Date().getFullYear();
    },
    openLegal() {
      const dialog = this.$refs.legalDialog;
      if (!dialog.open) dialog.showModal();
      if (location.hash !== LEGAL_HASH) history.replaceState(null, "", LEGAL_HASH);
    },
    closeLegal() {
      this.$refs.legalDialog.close();
    },
    onLegalBackdropClick(event) {
      // Clicks on the content hit .dialog-content; only clicks on the backdrop target the dialog itself.
      if (event.target === this.$refs.legalDialog) this.closeLegal();
    },
    onLegalClose() {
      if (location.hash === LEGAL_HASH) {
        history.replaceState(null, "", location.pathname + location.search);
      }
    }
  },
  mounted() {
    const openFromHash = () => {
      if (location.hash === LEGAL_HASH) this.openLegal();
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  }
}).mount("#app");
// Same order as the section background colors in style.css (they repeat every three sections).
const SECTION_COLORS = ["blue", "violet", "red"];

// Highlights the h1 in the color of the section currently being read.
// A reading line moves through the viewport as you scroll: at the top of the page it sits at the
// top of the screen, at the bottom of the page at the bottom of the screen. The highlighted section
// is the one the line is in, so the first and last sections are always reached, even on tall screens
// where the page barely scrolls.
const updateH1Background = () => {
  const sections = document.querySelectorAll("main > section");
  if (sections.length === 0) return;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
  const readingLine = window.innerHeight * progress;

  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= readingLine) current = index;
  });
  app.h1Background = SECTION_COLORS[current % SECTION_COLORS.length];
};

window.onload = () => {
  removeNoPreloadTransitionClasses();
  updateH1Background();
};
window.onscroll = updateH1Background;
