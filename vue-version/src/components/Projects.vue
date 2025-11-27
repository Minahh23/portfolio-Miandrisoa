<template>
  <section id="projects" class="container projects">
    <h2>Projects</h2>
    <div class="grid">
      <article v-for="(project, i) in projects" :key="i" class="card">
        <div class="card-media" aria-hidden="true"></div>
        <h3>{{ project.title }}</h3>
        <p>{{ project.desc }}</p>
        <p><a class="link" href="#">View project</a></p>
      </article>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      projects: [
        { title: 'Project One', desc: 'Short description of the project and technologies used.' },
        { title: 'Project Two', desc: 'Short description of the project and technologies used.' },
        { title: 'Project Three', desc: 'Short description of the project and technologies used.' },
      ],
    };
  },
};
</script>
