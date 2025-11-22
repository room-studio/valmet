<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative min-h-screen bg-slate-900 overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-5">
        <div class="absolute inset-0 bg-blue-700/10"></div>
      </div>

      <!-- Floating Elements -->
      <div class="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full opacity-60 parallax-float"></div>
      <div class="absolute top-40 right-20 w-3 h-3 bg-blue-300 rounded-full opacity-40 parallax-float" style="animation-delay: 1s;"></div>
      <div class="absolute bottom-40 left-20 w-1 h-1 bg-blue-500 rounded-full opacity-80 parallax-float" style="animation-delay: 2s;"></div>

      <div class="relative z-10 min-h-screen flex items-center">
        <div class="w-full max-w-7xl mx-auto px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <!-- Content Column -->
            <div class="lg:col-span-7 text-white">
              <!-- Logo -->
              <div class="mb-12 parallax-fade-in">
                <div class="flex items-center space-x-4">
                  <div class="w-16 h-16 bg-blue-700 rounded-lg flex items-center justify-center">
                    <span class="text-white font-bold text-2xl">V</span>
                  </div>
                  <div>
                    <h2 class="text-2xl font-bold text-white">VALMET</h2>
                    <p class="text-blue-300 text-sm">3D SCANNING SOLUTIONS</p>
                  </div>
                </div>
              </div>

              <!-- Title -->
              <div class="mb-8 parallax-slide-left">
                <h1 class="text-4xl lg:text-6xl font-light leading-tight mb-6 text-white">
                  <span class="font-bold text-gray-300">¿QUÉ ES EL ESCANEO LÁSER 3D?</span>
                  <!-- <br> -->
                  <!-- <span class="font-bold text-blue-400">Escaneo</span><br>
                  <span class="font-bold">NimbleTrack</span> -->
                </h1>
                <div class="w-24 h-1 bg-blue-700 mb-8"></div>
              </div>

              <!-- Claims -->
              <div class="space-y-6 mb-12 parallax-fade-in" style="animation-delay: 0.3s;">
                <div class="flex items-center space-x-4">
                  <div class="w-4 h-4 bg-blue-700 rounded-full"></div>
                  <p class="text-xl font-light text-white">El escaneo láser 3D digitaliza objetos, superficies o espacios en modelos tridimensionales precisos. Genera nubes de puntos con gran exactitud en un proceso rápido, seguro y versátil, aplicado en ingeniería, arquitectura, automoción, arte, cine, salud y educación.</p>
                </div>
                <!-- <div class="flex items-center space-x-4">
                  <div class="w-4 h-4 bg-blue-700 rounded-full"></div>
                  <p class="text-xl font-light text-white">Tecnología Portátil Avanzada</p>
                </div>
                <div class="flex items-center space-x-4">
                  <div class="w-4 h-4 bg-blue-700 rounded-full"></div>
                  <p class="text-xl font-light text-white">Eficiencia Operativa Superior</p>
                </div> -->
              </div>

              <!-- CTA Button -->
              <div class="parallax-fade-in" style="animation-delay: 0.6s;">
                <button @click="scrollToContact" class="group bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Solicitar Información
                  <span class="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                </button>
              </div>
            </div>

            <!-- Equipment Image -->
            <div class="lg:col-span-5 relative parallax-zoom">
              <div class="relative">
                <div class="absolute inset-0 bg-blue-700/10 rounded-3xl blur-3xl"></div>
                <div class="relative bg-slate-800 rounded-3xl p-8 border border-slate-700">
                  <img src="https://placehold.co/500x400/1e293b/3b82f6?text=NimbleTrack+Scanner" alt="Equipo de escaneo NimbleTrack" class="w-full h-auto rounded-2xl" />
                  
                  <!-- Floating stats -->
                  <div class="absolute -top-4 -right-4 bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 border border-slate-600">
                    <div class="text-center">
                      <div class="text-3xl font-bold text-white">±0.025mm</div>
                      <div class="text-sm text-gray-300">Precisión</div>
                    </div>
                  </div>
                  
                  <div class="absolute -bottom-4 -left-4 bg-slate-800/90 backdrop-blur-md rounded-2xl p-6 border border-slate-600">
                    <div class="text-center">
                      <div class="text-3xl font-bold text-white">1.3M</div>
                      <div class="text-sm text-gray-300">Puntos/seg</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <div class="flex flex-col items-center space-y-2">
          <span class="text-sm text-white">Scroll</span>
          <div class="w-px h-8 bg-white/60"></div>
        </div>
      </div>
    </section>

    <!-- Infinite Carousel -->
    <InfiniteCarousel />

    <!-- Capabilities Section -->
    <CapabilitiesSection />

    <!-- Technology Showcase -->
    <TechnologySection />

    <!-- Applications Section -->
    <ApplicationsSection />

    <!-- Technical Specifications -->
    <SpecificationsSection />

    <!-- FAQ Section -->
    <FaqSection :open-faq="openFaq" @toggle-faq="toggleFaq" />

    <!-- Contact Form -->
    <ContactSection 
      :form="form" 
      :is-submitting="isSubmitting" 
      :submit-message="submitMessage" 
      :submit-success="submitSuccess"
      @submit-form="submitForm" 
    />

    <!-- Footer -->
    <FooterSection />

    <!-- WhatsApp Button -->
    <WhatsAppButton 
      phone-number="+51987654321"
      message="Hola, me interesa conocer más sobre los servicios de escaneo NimbleTrack de VALMET"
      tooltip-text="Contáctanos por WhatsApp"
    />
  </div>
</template>

<script setup lang="ts">
// Define page meta
definePageMeta({
  title: 'Servicios de Escaneo NimbleTrack - VALMET',
  description: 'Servicios profesionales de escaneo 3D NimbleTrack con alta precisión para aplicaciones industriales.'
})

// Meta tags for SEO
useHead({
  title: 'SERVICIOS DE ESCANEO NIMBLETRACK - VALMET',
  meta: [
    { name: 'description', content: 'Servicios de escaneo 3D NimbleTrack con alta precisión. Tecnología láser avanzada para aplicaciones industriales.' },
    { name: 'keywords', content: 'NimbleTrack, escaneo 3D, VALMET, láser scanner, medición industrial, inspección portátil, CAD, ingeniería' },
    { property: 'og:title', content: 'SERVICIOS DE ESCANEO NIMBLETRACK - VALMET' },
    { property: 'og:description', content: 'Alta precisión, tecnología de escaneo 3D para aplicaciones industriales.' },
    { property: 'og:type', content: 'website' }
  ]
})

// Reactive data
const openFaq = ref(-1)
const isSubmitting = ref(false)
const submitMessage = ref('')
const submitSuccess = ref(false)

// Form data
const form = reactive({
  nombres: '',
  empresa: '',
  telefono: '',
  email: '',
  mensaje: ''
})

// Methods
const toggleFaq = (index: number) => {
  openFaq.value = openFaq.value === index ? -1 : index
}

const scrollToContact = () => {
  const contactSection = document.querySelector('#contact-section')
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' })
  }
}

const submitForm = async () => {
  isSubmitting.value = true
  submitMessage.value = ''

  try {
    const response = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        ...form,
        to: 'aticona@roomstudio.pe',
        subject: 'Nueva consulta sobre servicios de escaneo NimbleTrack'
      }
    })

    submitSuccess.value = true
    submitMessage.value = '¡Gracias por tu consulta! Nos pondremos en contacto contigo pronto.'

    // Reset form
    Object.keys(form).forEach(key => {
      form[key] = ''
    })

  } catch (error) {
    submitSuccess.value = false
    submitMessage.value = 'Hubo un error al enviar tu consulta. Por favor, intenta nuevamente.'
  } finally {
    isSubmitting.value = false
  }
}

// Parallax effects
onMounted(() => {
  const calculateProgress = (rect: DOMRect, triggerOffset = 0.2) => {
    const windowHeight = window.innerHeight
    const elementTop = rect.top
    const elementHeight = rect.height
    const triggerPoint = windowHeight * (1 - triggerOffset)

    if (elementTop + elementHeight < 0) return 1
    if (elementTop > triggerPoint) return 0

    const visibleHeight = Math.min(triggerPoint - elementTop, elementHeight)
    const progress = Math.max(0, Math.min(1, visibleHeight / (elementHeight * 0.8)))

    return progress * progress * (3 - 2 * progress)
  }

  const handleScroll = () => {
    const scrolled = window.pageYOffset

    // Parallax effects
    const parallaxBg = document.querySelector('.parallax-bg') as HTMLElement
    if (parallaxBg) {
      parallaxBg.style.transform = `translateY(${scrolled * 0.5}px)`
    }

    const parallaxContent = document.querySelector('.parallax-content') as HTMLElement
    if (parallaxContent) {
      parallaxContent.style.transform = `translateY(${scrolled * 0.2}px)`
    }

    const parallaxFloat = document.querySelectorAll('.parallax-float')
    parallaxFloat.forEach((element) => {
      (element as HTMLElement).style.transform = `translateY(${Math.sin(scrolled * 0.01) * 10}px)`
    })

    // Slide animations
    const slideRightElements = document.querySelectorAll('.parallax-slide-right')
    slideRightElements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      const progress = calculateProgress(rect, 0.25)
      const translateX = (1 - progress) * 60
      const opacity = Math.min(1, progress * 1.2)
      ;(element as HTMLElement).style.transform = `translateX(${translateX}px)`
      ;(element as HTMLElement).style.opacity = `${opacity}`
    })

    const slideLeftElements = document.querySelectorAll('.parallax-slide-left')
    slideLeftElements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      const progress = calculateProgress(rect, 0.25)
      const translateX = (progress - 1) * 60
      const opacity = Math.min(1, progress * 1.2)
      ;(element as HTMLElement).style.transform = `translateX(${translateX}px)`
      ;(element as HTMLElement).style.opacity = `${opacity}`
    })

    // Scale and fade effects
    const zoomElements = document.querySelectorAll('.parallax-zoom')
    zoomElements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      const progress = calculateProgress(rect, 0.2)
      const scale = 0.9 + (progress * 0.1)
      const opacity = Math.min(1, progress * 1.3)
      ;(element as HTMLElement).style.transform = `scale(${scale})`
      ;(element as HTMLElement).style.opacity = `${opacity}`
    })

    const fadeElements = document.querySelectorAll('.parallax-fade-in')
    fadeElements.forEach((element) => {
      const rect = element.getBoundingClientRect()
      const progress = calculateProgress(rect, 0.1)
      const translateY = (1 - progress) * 30
      const opacity = Math.min(1, progress * 1.5)
      ;(element as HTMLElement).style.opacity = `${opacity}`
      ;(element as HTMLElement).style.transform = `translateY(${translateY}px)`
    })
  }

  let ticking = false
  const throttledScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll()
        ticking = false
      })
      ticking = true
    }
  }

  setTimeout(handleScroll, 100)
  window.addEventListener('scroll', throttledScroll, { passive: true })
  window.addEventListener('resize', handleScroll, { passive: true })

  onUnmounted(() => {
    window.removeEventListener('scroll', throttledScroll)
    window.removeEventListener('resize', handleScroll)
  })
})
</script>

<style scoped>
/* Parallax Effects */
.parallax-bg,
.parallax-content,
.parallax-float,
.parallax-slide-right,
.parallax-slide-left,
.parallax-zoom,
.parallax-fade-in {
  will-change: transform, opacity;
}

.parallax-slide-right {
  transform: translateX(50px);
  opacity: 0;
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.8s ease-out;
}

.parallax-slide-left {
  transform: translateX(-50px);
  opacity: 0;
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.8s ease-out;
}

.parallax-zoom {
  transform: scale(0.8);
  opacity: 0;
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.8s ease-out;
}

.parallax-fade-in {
  transform: translateY(30px);
  opacity: 0;
  transition: transform 0.8s ease-out, opacity 0.8s ease-out;
}

/* Animations */
@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}

.animate-blob {
  animation: blob 7s infinite;
}

/* Responsive Design */
@media (max-width: 768px) {
  .text-4xl { font-size: 2rem; }
  .text-5xl { font-size: 2.5rem; }
  .text-7xl { font-size: 3rem; }
  
  /* Disable parallax on mobile for better performance */
  .parallax-bg,
  .parallax-content,
  .parallax-float,
  .parallax-slide-right,
  .parallax-slide-left,
  .parallax-zoom,
  .parallax-fade-in {
    transform: none !important;
    opacity: 1 !important;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .parallax-bg,
  .parallax-content,
  .parallax-float,
  .parallax-slide-right,
  .parallax-slide-left,
  .parallax-zoom,
  .parallax-fade-in {
    transform: none !important;
    transition: none !important;
    opacity: 1 !important;
  }
}

/* Utilities */
.bg-gradient-radial {
  background: radial-gradient(circle at 25% 25%, #1d4ed8 0%, transparent 50%), 
              radial-gradient(circle at 75% 75%, #1e40af 0%, transparent 50%);
}
</style>