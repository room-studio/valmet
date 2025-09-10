<template>
  <section class="py-16 bg-blue-700 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
      <!-- <div class=""> -->
        <div class="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium mb-6">
          <span class="w-3 h-3 bg-white rounded-full"></span>
          <span>Características Destacadas</span>
        </div>
        <h2 class="text-3xl lg:text-4xl font-bold text-white mb-4">
          Tecnología Avanzada
        </h2>
      <!-- </div> -->
    </div>

    <!-- Infinite Carousel -->
    <div class="relative">
      <div class="carousel-container">
        <div class="carousel-track" ref="carouselTrack">
          <!-- First set of items -->
          <div 
            v-for="(item, index) in carouselItems" 
            :key="`first-${index}`"
            class="carousel-item"
          >
            <div class="bg-blue-800/30 text-white rounded-2xl p-6 transition-all duration-300 transform hover:scale-102">
              <!-- <div class="flex flex-col items-center text-center space-y-4"> -->
                <div class="w-20 h-20 mb-8 flex items-center justify-center bg-blue-400/20 rounded-lg">
                  <img 
                    :src="item.icon" 
                    :alt="item.title"
                    class="w-8 h-8 object-contain filter brightness-15 invert"
                  />
                </div>
                <div>
                  <h3 class="text-2xl mb-10">{{ item.title }}</h3>
                  <p class="text-sm">{{ item.description }}</p>
                </div>
              <!-- </div> -->
            </div>
          </div>
          
          <!-- Duplicate set for infinite effect -->
          <div 
            v-for="(item, index) in carouselItems" 
            :key="`second-${index}`"
            class="carousel-item"
          >
            <div class="bg-blue-800/30 text-white rounded-2xl p-6 transition-all duration-300 transform hover:scale-102">
              <!-- <div class="flex flex-col items-center text-center space-y-4"> -->
                <div class="w-20 h-20 mb-8 flex items-center justify-center bg-blue-400/20 rounded-lg">
                  <img 
                    :src="item.icon" 
                    :alt="item.title"
                    class="w-8 h-8 object-contain filter brightness-15 invert"
                  />
                </div>
                <div>
                  <h3 class="text-2xl mb-10">{{ item.title }}</h3>
                  <p class="text-sm">{{ item.description }}</p>
                </div>
              <!-- </div> -->
            </div>
          </div>
        </div>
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

onMounted(() => {
  const track = document.querySelector('.carousel-track') as HTMLElement
  if (!track) return

  // Calculate the width of one complete set of items
  const itemWidth = 880 // width + gap
  const totalItems = carouselItems.length
  const oneSetWidth = itemWidth * totalItems

  let currentPosition = 0
  let animationId: number
  let isPaused = false
  const speed = 0.8 // pixels per frame

  const animate = () => {
    if (!isPaused) {
      currentPosition -= speed
      
      // Reset position when one complete set has passed
      if (Math.abs(currentPosition) >= oneSetWidth) {
        currentPosition = 0
      }
      
      track.style.transform = `translateX(${currentPosition}px)`
    }
    
    animationId = requestAnimationFrame(animate)
  }

  // Start animation
  animate()

  // Pause animation on hover
  track.addEventListener('mouseenter', () => {
    isPaused = true
  })

  track.addEventListener('mouseleave', () => {
    isPaused = false
  })

  // Cleanup on unmount
  onUnmounted(() => {
    if (animationId) {
      cancelAnimationFrame(animationId)
    }
  })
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
  width: fit-content;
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

/* Responsive adjustments */
@media (max-width: 768px) {
  .carousel-item {
    width: 220px;
  }
  
  .carousel-track {
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .carousel-item {
    width: 200px;
  }
  
  .carousel-track {
    gap: 12px;
  }
}
</style>