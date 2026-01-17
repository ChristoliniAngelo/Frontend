<template>
  <div>
    <Navbar />
    <main class="main">
      <div class="main-container">
        <div class="gratitude-message">
          <h1>Terima Kasih!</h1>
          <p>Anda telah memberikan rating untuk sistem rekomendasi adopsi KucingKu.</p>
          <p>Kontribusi Anda sangat berharga untuk pengembangan dan penelitian kami.</p>
          <button class="gratitude-button" @click="goHome">
            Kembali ke Beranda
          </button>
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
  name: 'Gratitude',
  components: {
    Navbar,
    Footer
  },
  methods: {
    goHome() {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.gratitude-message {
  text-align: center;
  padding: 40px;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  max-width: 600px;
  margin: 0 auto;
}

.gratitude-message h1 {
  color: #ff6600;
  margin-bottom: 20px;
}

.gratitude-message p {
  font-size: 18px;
  margin-bottom: 15px;
  color: #333;
}

.gratitude-button {
  background-color: #ff6600;
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 18px;
  cursor: pointer;
  margin-top: 20px;
  transition: background-color 0.3s ease;
}

.gratitude-button:hover {
  background-color: #ff9933;
}
</style>
