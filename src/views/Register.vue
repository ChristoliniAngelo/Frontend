<template>
  <div>
    <Navbar />
    <main class="main">
      <div class="main-container">
        <div class="content-container">
          <h1 class="content-title">Create an Account</h1>
          <div class="scrollable-container">
            <form class="register-form" @submit.prevent="handleRegister">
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
                <label for="email" class="form-label">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="formData.email" 
                  class="form-control" 
                  required
                >
              </div>
              
              <div class="form-group">
                <label for="age" class="form-label">Age</label>
                <input 
                  type="number" 
                  id="age" 
                  v-model="formData.age" 
                  class="form-control" 
                  required
                >
              </div>
              
              <div class="form-group">
                <label for="usergender" class="form-label">Gender</label>
                <select id="usergender" v-model="formData.usergender" class="form-select" required>
                  <option value="" disabled selected>Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="userlocation" class="form-label">Location</label>
                <select id="userlocation" v-model="formData.userlocation" class="form-select" required>
                  <option value="" disabled selected>Select location</option>
                  <option value="Jakarta">Jakarta</option>
                  <option value="Surabaya">Surabaya</option>
                  <option value="Sidoarjo">Sidoarjo</option>
                  <option value="Kota Lainnya">Other</option>
                </select>
              </div>
              
              <div class="form-group password-wrapper">
                <label for="password" class="form-label">Password</label>
                <input 
                  :type="showPassword ? 'text' : 'password'" 
                  id="password" 
                  v-model="formData.password" 
                  class="form-control" 
                  required
                >
                <i 
                  :class="['fas', showPassword ? 'fa-eye-slash' : 'fa-eye', 'toggle-password']"
                  @click="showPassword = !showPassword"
                ></i>
              </div>
              
              <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
              <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>
              
              <button type="submit" class="btn btn-primary">Register</button>
              <p class="login-link">
                Already have an account? 
                <router-link to="/login">Login here</router-link>
              </p>
            </form>
          </div>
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
  name: 'Register',
  components: {
    Navbar,
    Footer
  },
  data() {
    return {
      formData: {
        username: '',
        email: '',
        age: '',
        usergender: '',
        userlocation: '',
        password: ''
      },
      showPassword: false,
      errorMessage: '',
      successMessage: ''
    }
  },
  methods: {
    async handleRegister() {
      try {
        // Replace with your actual API endpoint
        await axios.post('/api/register', this.formData)
        
        this.successMessage = 'Registration successful! Redirecting to login...'
        this.errorMessage = ''
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
          this.$router.push('/login')
        }, 2000)
      } catch (error) {
        this.errorMessage = error.response?.data?.message || 'Registration failed. Please try again.'
        this.successMessage = ''
      }
    }
  }
}
</script>

<style scoped>
.password-wrapper {
  position: relative;
}

.password-wrapper .toggle-password {
  position: absolute;
  top: 75%;
  right: 10px;
  transform: translateY(-50%);
  cursor: pointer;
}

.content-container {
  max-height: 80vh;
  overflow-y: auto;
}

.content-container::-webkit-scrollbar {
  width: 0;
}
</style>
