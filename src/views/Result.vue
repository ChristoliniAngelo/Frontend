<template>
  <div>
    <Navbar />
    <main class="main" style="overflow-y: scroll; overflow-x: hidden;">
      <div class="main-container">
        <div class="additional-content">
          <h2 id="recommendation-title">Recommended Cats For You</h2>
          <button 
            id="user-pref-btn" 
            @click="loadRecommendations('user')"
            :class="{ active: activeModel === 'user' }"
          >
            User K-Means Model
          </button>
          <button 
            id="cat-pref-btn" 
            @click="loadRecommendations('cat')"
            :class="{ active: activeModel === 'cat' }"
          >
            Cat K-Means Model
          </button>
          
          <!-- Loading state -->
          <div v-if="loading" class="text-center mt-4">
            <div class="spinner-border text-warning" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>

          <!-- Cats container -->
          <div id="cats-container" class="row mt-4">
            <div 
              v-for="cat in displayedCats" 
              :key="cat.id" 
              class="col-md-4 mb-4"
            >
              <div class="card">
                <img 
                  :src="getCatImageUrl(cat)"
                  class="card-img-top" 
                  :alt="cat.nama_kucing"
                  style="height: 200px; object-fit: cover;"
                >
                <div class="card-body">
                  <h5 class="card-title">{{ cat.nama_kucing }}</h5>
                  <p class="card-text">
                    <strong>Ras:</strong> {{ cat.rasKucing }}<br>
                    <strong>Gender:</strong> {{ cat.jenis_kelamin }}<br>
                    <strong>Umur:</strong> {{ cat.umur }}<br>
                    <strong>Warna:</strong> {{ cat.warna }}<br>
                    <strong>Lokasi:</strong> {{ cat.lokasi }}<br>
                    <strong>Vaksinasi:</strong> {{ cat.status_vaksinasi }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div v-if="cats.length === 0 && !loading" class="text-center mt-4">
            <p>No recommendations found. Please try different preferences.</p>
          </div>

          <button 
            v-if="displayedCats.length < cats.length" 
            id="load-more-btn"
            @click="loadMore"
            class="btn btn-warning mt-4"
          >
            Load More <i class="fas fa-paw"></i>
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
  name: 'Result',
  components: {
    Navbar,
    Footer
  },
  data() {
    return {
      cats: [],
      displayedCats: [],
      loading: false,
      activeModel: 'user',
      itemsPerPage: 6,
      currentPage: 1
    }
  },
  mounted() {
    this.loadRecommendations('user')
  },
  methods: {
    async loadRecommendations(model) {
      this.loading = true
      this.activeModel = model
      this.currentPage = 1
      
      try {
        const endpoint = model === 'user' 
          ? '/api/recommended-cats-user' 
          : '/api/recommended-cats-cat'
        
        const response = await axios.get(endpoint)
        this.cats = response.data
        this.updateDisplayedCats()
      } catch (error) {
        console.error('Error loading recommendations:', error)
        this.cats = []
      } finally {
        this.loading = false
      }
    },
    updateDisplayedCats() {
      const startIndex = 0
      const endIndex = this.currentPage * this.itemsPerPage
      this.displayedCats = this.cats.slice(startIndex, endIndex)
    },
    loadMore() {
      this.currentPage++
      this.updateDisplayedCats()
    },
    getCatImageUrl(cat) {
      if (!cat.FotoKucing) {
        return '/placeholder-cat.jpg'
      }
      
      // If it's already a full URL (Cloudinary, etc.)
      if (cat.FotoKucing.startsWith('http')) {
        return cat.FotoKucing
      }
      
      // If it's a local path (starts with /)
      if (cat.FotoKucing.startsWith('/')) {
        return cat.FotoKucing
      }
      
      // Otherwise use backend API
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      return `${apiUrl}/cat-image/${cat.id}`
    }
  }
}
</script>

<style scoped>
button.active {
  background-color: #ff9933;
  color: white;
}

#load-more-btn {
  display: block;
  margin: 20px auto;
}
</style>
