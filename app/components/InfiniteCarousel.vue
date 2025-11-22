<template>
  <section class="py-16 bg-blue-700 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <!-- Title and Description Column -->
        <div>
          <div
            class="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium mb-6">
            <span class="w-3 h-3 bg-white rounded-full"></span>
            <span>Características Destacadas</span>
          </div>
          <h2 class="text-3xl lg:text-4xl font-bold text-white mb-4">
            Tecnología Avanzada
          </h2>
          <p class="text-blue-100 text-lg">
            Descubre las características innovadoras que hacen del NimbleTrack la solución más avanzada en escaneo 3D
            industrial.
          </p>
        </div>

        <!-- Controls Column -->
        <div class="flex justify-end items-end space-x-4">
          <button @click="previousSlide"
            class="w-12 h-12 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            :disabled="isAnimating">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <button @click="nextSlide"
            class="w-12 h-12 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            :disabled="isAnimating">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Manual Carousel -->
    <div class="relative">
      <div class="carousel-container">
        <div class="carousel-track" ref="carouselTrack">
          <div v-for="(item, index) in carouselItems" :key="index" class="carousel-item">
            <div
              class="bg-blue-800/30 text-white rounded-2xl p-6 transition-all duration-300 transform hover:scale-102">
              <div class="w-20 h-20 mb-8 flex items-center justify-center bg-blue-400/20 rounded-lg">
                <img :src="item.icon" :alt="item.title" class="w-12 h-12 object-contain filter brightness-0 invert" />
              </div>
              <div>
                <h3 class="text-2xl mb-10">{{ item.title }}</h3>
                <p class="text-sm">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Indicators -->
      <div class="flex justify-center mt-8 space-x-2">
        <button v-for="(item, index) in (carouselItems.length - itemsPerView + 1)" :key="index"
          @click="goToSlide(index)" class="w-3 h-3 rounded-full transition-all duration-300"
          :class="currentSlide === index ? 'bg-white' : 'bg-blue-400/50 hover:bg-blue-400/80'"></button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const carouselItems = [
  {
    title: 'Medición Wireless',
    description: 'Conectividad inalámbrica avanzada',
    icon: '/images/caracteristicas/WIRELESS.svg'
  },
  {
    title: 'Precisión de Grado Industrial',
    description: 'Exactitud profesional garantizada',
    icon: '/images/caracteristicas/GRADO INDUSTRIAL.svg'
  },
  {
    title: 'Tasa de Recuadros 120',
    description: 'Captura de alta velocidad',
    icon: '/images/caracteristicas/TAZA RECUADROS.svg'
  },
  {
    title: 'Escaneo 3D Libre de Objetivos',
    description: 'Sin necesidad de marcadores',
    icon: '/images/caracteristicas/ESCANEO LIBRE.svg'
  },
  {
    title: 'Diseño Compacto',
    description: 'Portabilidad y facilidad de uso',
    icon: '/images/caracteristicas/TRANSPORTE FACIL.svg'
  },
  {
    title: '36 Patentes',
    description: 'Tecnología innovadora protegida',
    icon: '/images/caracteristicas/36 PATENTES.svg'
  }
]

// Reactive variables
const currentSlide = ref(0)
const isAnimating = ref(false)
const itemsPerView = ref(3) // Default for desktop
const carouselTrack = ref<HTMLElement>()

// Methods
const updateItemsPerView = () => {
  if (typeof window !== 'undefined') {
    if (window.innerWidth < 640) {
      itemsPerView.value = 1
    } else if (window.innerWidth < 1024) {
      itemsPerView.value = 2
    } else {
      itemsPerView.value = 3
    }
  }
}

const goToSlide = (slideIndex: number) => {
  if (isAnimating.value) return

  isAnimating.value = true
  currentSlide.value = slideIndex

  const track = carouselTrack.value
  if (!track) return

  const itemWidth = track.children[0]?.clientWidth || 400
  const gap = 48 // 3rem gap
  const translateX = -slideIndex * (itemWidth + gap)

  track.style.transform = `translateX(${translateX}px)`

  setTimeout(() => {
    isAnimating.value = false
  }, 500)
}

const nextSlide = () => {
  const maxSlides = carouselItems.length - itemsPerView.value
  const nextIndex = currentSlide.value >= maxSlides ? 0 : currentSlide.value + 1
  goToSlide(nextIndex)
}

const previousSlide = () => {
  const maxSlides = carouselItems.length - itemsPerView.value
  const prevIndex = currentSlide.value <= 0 ? maxSlides : currentSlide.value - 1
  goToSlide(prevIndex)
}

onMounted(() => {
  updateItemsPerView()
  window.addEventListener('resize', updateItemsPerView)

  // Initialize carousel position
  nextTick(() => {
    goToSlide(0)
  })
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', updateItemsPerView)
  }
})
</script>

<style scoped>
.carousel-container {
  overflow: hidden;
  width: 100%;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.carousel-track {
  display: flex;
  gap: 3rem;
  transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: transform;
}

.carousel-item {
  flex-shrink: 0;
  width: 400px;
}

/* Smooth animation for better performance */
.carousel-track {
  backface-visibility: hidden;
  perspective: 1000px;
}

/* Button disabled state */
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

button:disabled:hover {
  background-color: inherit;
  transform: none !important;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .carousel-item {
    width: 350px;
  }

  .carousel-track {
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .carousel-item {
    width: 300px;
  }

  .carousel-track {
    gap: 1.5rem;
  }
}

@media (max-width: 640px) {
  .carousel-item {
    width: 280px;
  }

  .carousel-track {
    gap: 1rem;
  }
}
</style>