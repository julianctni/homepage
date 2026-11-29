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
window.onload = () => removeNoPreloadTransitionClasses();
window.onscroll = () => {
  const scrollHeight = document.body.scrollHeight - window.innerHeight;
  const currentScrollPosition = window.scrollY;
  const scrollProgress = currentScrollPosition / scrollHeight;
  console.log(scrollProgress);
  if (scrollProgress < 1/3) {
    app.h1Background = "blue";
  } else if (scrollProgress >= 1/3 && scrollProgress < 2/3) {
    app.h1Background = "violet";
  } else {
    app.h1Background = "red";
  }
};
