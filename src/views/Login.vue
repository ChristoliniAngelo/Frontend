<template>
  <div>
    <Navbar />
    <main class="main">
      <div class="main-container">
        <div class="content-container">
          <h1 class="content-title">Login to KucingKu</h1>
          <form class="login-form" @submit.prevent="handleLogin">
            <div class="form-group">
              <label for="username" class="form-label">Username</label>
              <input 
                type="text" 
                id="username" 
                v-model="formData.username" 
                class="form-control" 
                required
              >
            </div>
            <div class="form-group">
              <label for="password" class="form-label">Password</label>
              <input 
                type="password" 
                id="password" 
                v-model="formData.password" 
                class="form-control" 
                required
              >
            </div>
            <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
            <button type="submit" class="btn btn-primary">Login</button>
            <p class="register-link">
              Don't have an account? 
              <router-link to="/register">Register now</router-link>
            </p>
          </form>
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
  name: 'Login',
  components: {
    Navbar,
    Footer
  },
  data() {
    return {
      formData: {
        username: '',
        password: ''
      },
      errorMessage: ''
    }
  },
  methods: {
    async handleLogin() {
      try {
        // Replace with your actual API endpoint
        const response = await axios.post('/api/login', this.formData)
        
        // Store user session
        sessionStorage.setItem('userId', response.data.userId)
        
        // Redirect to welcome page
        this.$router.push('/welcome')
      } catch (error) {
        this.errorMessage = error.response?.data?.message || 'Login failed. Please try again.'
      }
    }
  }
}
</script>
