import { createApp } from 'vue';
import education from './../data/education';
import projects from './../data/projects';
import workExperience from '../data/work_experience';
import './../css/style.css';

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
      h1Background: "blue"
    };
  },
  methods: {
    setH1Background(color) {
      this.h1Background = color;
    },
    getCurrentYear() {
      return new Date().getFullYear();
    }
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
