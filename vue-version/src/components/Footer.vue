<template>
  <footer class="site-footer">
    <div class="container">
      <p>© {{ year }} Your Name — Built with Vue.</p>
    </div>
  </footer>
</template>

<script>
export default {
  data() {
    return {
      year: new Date().getFullYear(),
    };
  },
};
</script>
