<template>
  <div>
    <Navbar />
    <main class="main">
      <div class="main-container">
        <div class="content-container">
          <h1 id="welcome-message" class="content-title">{{ welcomeMessage }}</h1>
          <p class="content-text">Ready to find your perfect cat?</p>
          <div v-if="gratitudeMessage" id="gratitude-message" style="color: orange;">
            <p>{{ gratitudeMessage }}</p>
          </div>
          <button id="start-button" class="btn btn-primary" @click="startRecommendation">
            Start Recommendation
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
import axios from 'axios'

export default {
  name: 'Welcome',
  components: {
    Navbar,
    Footer
  },
  data() {
    return {
      welcomeMessage: 'Welcome!',
      gratitudeMessage: ''
    }
  },
  async mounted() {
    await this.fetchUsername()
    this.checkGratitudeMessage()
  },
  methods: {
    async fetchUsername() {
      try {
        const response = await axios.get('/api/get-username')
        this.welcomeMessage = `Hi, ${response.data.username}!`
      } catch (error) {
        console.error('Error fetching username:', error)
      }
    },
    checkGratitudeMessage() {
      const urlParams = new URLSearchParams(window.location.search)
      const message = urlParams.get('message')
      if (message) {
        this.gratitudeMessage = message
      }
    },
    startRecommendation() {
      this.$router.push('/form-cat')
    }
  }
}
</script>
