<template>
  <section id="contact" class="container contact">
    <h2>Contact</h2>
    <form 
      :action="formAction" 
      method="POST" 
      novalidate
      @submit="handleSubmit"
    >
      <label for="name">Name</label>
      <input id="name" name="name" type="text" required />

      <label for="email">Email</label>
      <input id="email" name="email" type="email" required />

      <label for="message">Message</label>
      <textarea id="message" name="message" rows="6" required></textarea>

      <button class="btn" type="submit">Send message</button>
      <p 
        v-if="feedback"
        class="form-feedback" 
        role="status" 
        aria-live="polite"
        :style="{ color: isError ? '#ffb4b4' : '#9ff' }"
      >
        {{ feedback }}
      </p>
    </form>
  </section>
</template>

<script>
export default {
  data() {
    return {
      formAction: 'https://formspree.io/f/xvgondze',
      feedback: '',
      isError: false,
    };
  },
  methods: {
    handleSubmit(e) {
      const form = e.target;
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();

      if (!name || !email || !message) {
        e.preventDefault();
        this.feedback = 'Please complete all fields before sending.';
        this.isError = true;
        return;
      }

      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        e.preventDefault();
        this.feedback = 'Please provide a valid email address.';
        this.isError = true;
        return;
      }

      this.feedback = 'Sending...';
      this.isError = false;
    },
  },
};
</script>
