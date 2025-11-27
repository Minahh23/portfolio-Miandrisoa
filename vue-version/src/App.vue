<template>
  <div id="app" style="display:flex;flex-direction:column;min-height:100vh">
    <Header :menuOpen="menuOpen" @toggle-menu="menuOpen = !menuOpen" />
    <main style="flex:1">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </div>
</template>

<script>
import { ref } from 'vue';
import Header from './components/Header.vue';
import Hero from './components/Hero.vue';
import About from './components/About.vue';
import Projects from './components/Projects.vue';
import Skills from './components/Skills.vue';
import Contact from './components/Contact.vue';
import Footer from './components/Footer.vue';

export default {
  components: {
    Header, Hero, About, Projects, Skills, Contact, Footer,
  },
  setup() {
    const menuOpen = ref(false);
    return { menuOpen };
  },
};
</script>
