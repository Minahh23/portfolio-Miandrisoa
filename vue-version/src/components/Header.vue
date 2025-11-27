<template>
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="#">Your Name</a>
      <button 
        class="nav-toggle" 
        @click="$emit('toggle-menu')"
        aria-label="Toggle navigation"
      >
        ☰
      </button>
      <nav class="nav">
        <ul :class="['menu', { active: menuOpen }]">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  props: ['menuOpen'],
};
</script>
