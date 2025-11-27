<template>
  <section id="skills" class="container skills">
    <h2>Skills</h2>
    <ul class="skill-list">
      <li v-for="(skill, i) in skills" :key="i">{{ skill }}</li>
    </ul>
  </section>
</template>

<script>
export default {
  data() {
    return {
      skills: [
        'JavaScript / TypeScript',
        'React / Vue / Svelte',
        'Node.js / Express',
        'HTML / CSS / Accessibility',
        'Testing / CI',
      ],
    };
  },
};
</script>
