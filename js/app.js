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

// Highlights the h1 in the color of the section currently in view.
const updateH1Background = () => {
  const sections = document.querySelectorAll("main > section");
  if (sections.length === 0) return;

  const scrolledToBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
  let current = 0;
  if (scrolledToBottom) {
    // The last section may be too short to ever reach the middle of the screen.
    current = sections.length - 1;
  } else {
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= window.innerHeight / 2) current = index;
    });
  }
  app.h1Background = SECTION_COLORS[current % SECTION_COLORS.length];
};

window.onload = () => {
  removeNoPreloadTransitionClasses();
  updateH1Background();
};
window.onscroll = updateH1Background;
