<template>
  <div>
    <Navbar />
    <main class="main">
      <div class="main-container">
        <div class="content-container">
          <h1 class="content-title">Cat Preference Form</h1>
          <form class="catpreference-form" @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="jenis_kelamin" class="form-label">Jenis Kelamin Kucing:</label>
              <select 
                class="form-select" 
                id="jenis_kelamin" 
                v-model="formData.jenis_kelamin" 
                required
              >
                <option value="" disabled selected>Pilih jenis kelamin kucing</option>
                <option value="Jantan">Jantan</option>
                <option value="Betina">Betina</option>
              </select>
            </div>

            <div class="form-group">
              <label for="umur" class="form-label">Umur Kucing:</label>
              <select 
                class="form-select" 
                id="umur" 
                v-model="formData.umur" 
                required
              >
                <option value="" disabled selected>Pilih umur kucing</option>
                <option value="Kitten">Kitten (0-1 tahun)</option>
                <option value="Young">Young (1-3 tahun)</option>
                <option value="Adult">Adult (3-7 tahun)</option>
                <option value="Senior">Senior (7+ tahun)</option>
              </select>
            </div>

            <div class="form-group">
              <label for="warna" class="form-label">Warna Kucing:</label>
              <select 
                class="form-select" 
                id="warna" 
                v-model="formData.warna" 
                required
              >
                <option value="" disabled selected>Pilih warna kucing</option>
                <option value="Hitam">Hitam</option>
                <option value="Putih">Putih</option>
                <option value="Coklat">Coklat</option>
                <option value="Abu-abu">Abu-abu</option>
                <option value="Orange">Orange</option>
              </select>
            </div>

            <div class="form-group">
              <label for="vaksinasi" class="form-label">Status Vaksinasi:</label>
              <select 
                class="form-select" 
                id="vaksinasi" 
                v-model="formData.vaksinasi" 
                required
              >
                <option value="" disabled selected>Pilih status vaksinasi kucing</option>
                <option value="Sudah">Sudah divaksin</option>
                <option value="Belum">Belum divaksin</option>
              </select>
            </div>

            <div v-if="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
            
            <button type="submit" class="btn btn-primary" style="width: 100%; font-size: 20px;">
              Submit!
            </button>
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
  name: 'FormCat',
  components: {
    Navbar,
    Footer
  },
  data() {
    return {
      formData: {
        jenis_kelamin: '',
        umur: '',
        warna: '',
        vaksinasi: ''
      },
      errorMessage: ''
    }
  },
  methods: {
    async handleSubmit() {
      try {
        // Replace with your actual API endpoint
        await axios.post('/api/cat-preferences', this.formData)
        
        // Redirect to results page
        this.$router.push('/result')
      } catch (error) {
        this.errorMessage = error.response?.data?.message || 'Failed to submit preferences. Please try again.'
      }
    }
  }
}
</script>
