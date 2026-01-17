<template>
  <header class="header">
    <div class="logo">
      <router-link to="/">
        <img src="../assets/image/logo.png" alt="Logo">
      </router-link>
    </div>
    <nav class="menu">
      <ul>
        <li><router-link to="/">Home</router-link></li>
        <li><a href="#" @click.prevent="checkLogin">Get Recommendations</a></li>
        <li>
          <a href="https://docs.google.com/spreadsheets/d/1ca9vhNQzO8qi3vzd6aRUyMvliq9EdK-7IvCpcU_fX-U/edit?usp=sharing" target="_blank">
            Cat Dataset
          </a>
        </li>
        <li>
          <a class="github-logo" href="https://github.com/ChristoliniAngelo/KucingKu-Web.git" target="_blank">
            <img src="../assets/image/git.png" alt="GitHub" style="width: 30px; height: 30px;">
          </a>
        </li>
        <li v-if="isAuthenticated">
          <a href="#" @click.prevent="logout">Log Out</a>
        </li>
      </ul>
    </nav>

    <!-- Login overlay -->
    <div v-if="showLoginOverlay" class="overlay" @click="showLoginOverlay = false">
      <div class="message" @click.stop>
        <p>Anda harus login terlebih dahulu!</p>
        <button @click="redirectToLogin">Login</button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      showLoginOverlay: false
    }
  },
  computed: {
    isAuthenticated() {
      return !!sessionStorage.getItem('userId')
    }
  },
  methods: {
    checkLogin() {
      if (!this.isAuthenticated) {
        this.showLoginOverlay = true
      } else {
        this.$router.push('/form-cat')
      }
    },
    redirectToLogin() {
      this.showLoginOverlay = false
      this.$router.push('/login')
    },
    logout() {
      sessionStorage.removeItem('userId')
      this.$router.push('/')
    }
  }
}
</script>
