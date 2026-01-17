<template>
  <div>
    <Navbar />
    <main class="main">
      <div class="main-container">
        <div class="content-container">
          <h1 class="content-title">Welcome to KucingKu</h1>
          <p class="content-text">Find your perfect cat companion</p>
          <router-link to="/login" class="btn btn-primary">Get Started</router-link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script>
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'

export default {
  name: 'Home',
  components: {
    Navbar,
    Footer
  }
}
</script>
