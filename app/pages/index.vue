<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
    <!-- Animated Background Elements -->
    <div class="absolute inset-0">
      <div class="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
    </div>

    <!-- Grid Pattern Overlay -->
    <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>

    <!-- Main Content -->
    <div class="relative z-10 flex items-center justify-center min-h-screen px-4">
      <div class="text-center max-w-2xl mx-auto">
        
        <!-- Logo Section -->
        <div class="mb-8 animate-fade-in-up">
          <div class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-2xl mb-6 shadow-2xl">
            <span class="text-3xl font-black text-white">V</span>
          </div>
          <h1 class="text-5xl lg:text-7xl font-black text-white mb-4 tracking-tight">
            VALMET
          </h1>
          <div class="w-24 h-1 bg-gradient-to-r from-emerald-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        <!-- Status Message -->
        <div class="mb-12 animate-fade-in-up delay-200">
          <div class="inline-flex items-center px-6 py-3 bg-emerald-500/20 border border-emerald-400/30 rounded-full backdrop-blur-sm mb-6">
            <div class="w-3 h-3 bg-emerald-400 rounded-full mr-3 animate-pulse"></div>
            <span class="text-emerald-300 font-medium">En Construcción</span>
          </div>
          
          <h2 class="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight">
            Estamos construyendo algo increíble
          </h2>
          <p class="text-gray-300 text-lg leading-relaxed max-w-lg mx-auto">
            Nuestra nueva plataforma digital estará disponible pronto. Mientras tanto, 
            puedes contactarnos directamente para conocer nuestras soluciones metalmecánicas.
          </p>
        </div>

        <!-- Contact Links -->
        <div class="mb-12 animate-fade-in-up delay-400">
          <div class="flex flex-wrap justify-center gap-4">
            <!-- Phone -->
            <a 
              href="tel:+51952714708" 
              class="group flex items-center space-x-3 px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div class="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center group-hover:bg-blue-400 transition-colors">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="m20.487 17.14-4.065-3.696a1.001 1.001 0 0 0-1.391.043l-2.393 2.461c-.576-.11-1.734-.471-2.926-1.66-1.192-1.193-1.553-2.354-1.66-2.926l2.459-2.394a1 1 0 0 0 .043-1.391L6.859 3.513a1 1 0 0 0-1.391-.087l-2.17 1.861a1 1 0 0 0-.29.649c-.015.25-.301 6.172 4.291 10.766C11.305 20.707 16.323 21 17.705 21c.202 0 .326-.006.359-.008a.992.992 0 0 0 .648-.291l1.86-2.171a.997.997 0 0 0-.085-1.39z"/>
                </svg>
              </div>
              <div class="text-left">
                <div class="text-white font-medium">Llamar</div>
                <div class="text-gray-300 text-sm">+51 952 714 708</div>
              </div>
            </a>

            <!-- WhatsApp -->
            <a 
              href="https://wa.me/+51952714708" 
              target="_blank"
              class="group flex items-center space-x-3 px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div class="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center group-hover:bg-green-400 transition-colors">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M18.403 5.633A8.919 8.919 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.198 4.488L3 21.116l4.759-1.249a8.981 8.981 0 0 0 4.29 1.093h.004c4.947 0 8.975-4.027 8.977-8.977a8.926 8.926 0 0 0-2.627-6.35m-6.35 13.812h-.003a7.446 7.446 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.448 7.448 0 0 1-1.141-3.971c.002-4.114 3.349-7.461 7.465-7.461a7.413 7.413 0 0 1 5.275 2.188 7.42 7.42 0 0 1 2.183 5.279c-.002 4.114-3.349 7.462-7.461 7.462m4.093-5.589c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.112s-.58.729-.711.879-.262.168-.486.056-.947-.349-1.804-1.113c-.667-.595-1.117-1.329-1.248-1.554s-.014-.346.099-.458c.101-.1.224-.262.336-.393.112-.131.149-.224.224-.374s.038-.281-.019-.393c-.056-.113-.505-1.217-.692-1.666-.181-.435-.366-.377-.504-.383a9.65 9.65 0 0 0-.429-.008.826.826 0 0 0-.599.28c-.206.225-.785.767-.785 1.871s.804 2.171.916 2.321c.112.15 1.582 2.415 3.832 3.387.536.231.954.369 1.279.473.537.171 1.026.146 1.413.089.431-.064 1.327-.542 1.514-1.066.187-.524.187-.973.131-1.067-.056-.094-.207-.151-.43-.263"/>
                </svg>
              </div>
              <div class="text-left">
                <div class="text-white font-medium">WhatsApp</div>
                <div class="text-gray-300 text-sm">Mensaje directo</div>
              </div>
            </a>

            <!-- Location -->
            <a 
              href="https://maps.app.goo.gl/Ms5sH6WCv4H6RGxm7" 
              target="_blank"
              class="group flex items-center space-x-3 px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div class="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center group-hover:bg-pink-400 transition-colors">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C7.589 2 4 5.589 4 9.995 3.971 16.44 11.696 21.784 12 22c0 0 8.029-5.56 8-12 0-4.411-3.589-8-8-8zm0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                </svg>
              </div>
              <div class="text-left">
                <div class="text-white font-medium">Ubicación</div>
                <div class="text-gray-300 text-sm">Ver en Maps</div>
              </div>
            </a>
          </div>
        </div>

        <!-- Preview Link -->
        <div class="animate-fade-in-up delay-600">
          <div class="inline-flex items-center px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm mb-6">
            <span class="text-gray-400 text-sm mr-2">Vista previa disponible:</span>
          </div>
          <NuxtLink 
            to="/escaner" 
            class="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
          >
            <span>Servicios de Escaneo 3D</span>
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
          </NuxtLink>
        </div>

        <!-- Progress Indicator -->
        <div class="mt-12 animate-fade-in-up delay-800">
          <div class="text-gray-400 text-sm mb-3">Progreso del desarrollo</div>
          <div class="w-full max-w-md mx-auto bg-gray-800 rounded-full h-2">
            <div class="bg-gradient-to-r from-emerald-400 to-blue-500 h-2 rounded-full animate-progress" style="width: 75%"></div>
          </div>
          <div class="text-gray-400 text-xs mt-2">75% completado</div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="absolute bottom-0 left-0 right-0 z-10 py-6 text-center">
      <div class="text-gray-400 text-sm">
        &copy; 2024 Valmet S.A.C. - Desarrollado por 
        <a 
          href="https://roomstudio.pe" 
          target="_blank" 
          class="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
        >
          Room Estudio
        </a>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Meta tags para SEO
useHead({
  title: 'Valmet S.A.C. | Página en Construcción - Innovación en Metalmecánica',
  meta: [
    { name: 'description', content: 'Estamos trabajando en nuestra nueva web para ofrecerte soluciones metalmecánicas avanzadas. Contáctanos en info@valmet.com.pe para más información.' },
    { name: 'keywords', content: 'Valmet, metalmecánica, soluciones industriales, minería, construcción, Arequipa, servicios metalmecánicos, innovación industrial' },
    { name: 'robots', content: 'index, follow' },
    { name: 'author', content: 'Valmet S.A.C.' },
    { property: 'og:title', content: 'Valmet S.A.C. | Página en Construcción' },
    { property: 'og:description', content: 'Nuestra nueva web estará lista pronto. Contáctanos para más información.' },
    { property: 'og:url', content: 'https://www.valmet.com.pe' },
    { property: 'og:type', content: 'website' }
  ]
})

// Google Analytics (si necesitas agregar el tracking)
// Google Analytics (si necesitas agregar el tracking)
// useHead({
//   script: [
//     {
//       async: true,
//       src: 'https://www.googletagmanager.com/gtag/js?id=G-KM832BEPBG'
//     },
//     {
//       innerHTML: `
//         window.dataLayer = window.dataLayer || [];
//         function gtag(){dataLayer.push(arguments);}
//         gtag('js', new Date());
//         gtag('config', 'G-KM832BEPBG');
//       `
//     }
//   ]
// })
</script>

<style scoped>
/* Animaciones personalizadas */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes progress {
  from {
    width: 0%;
  }
  to {
    width: 75%;
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
}

.animate-fade-in-up.delay-200 {
  animation-delay: 0.2s;
  opacity: 0;
}

.animate-fade-in-up.delay-400 {
  animation-delay: 0.4s;
  opacity: 0;
}

.animate-fade-in-up.delay-600 {
  animation-delay: 0.6s;
  opacity: 0;
}

.animate-fade-in-up.delay-800 {
  animation-delay: 0.8s;
  opacity: 0;
}

.animate-progress {
  animation: progress 2s ease-out 1s forwards;
  width: 0%;
}

/* Grid pattern background */
.bg-grid-pattern {
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* Hover effects */
.group:hover .group-hover\:translate-x-1 {
  transform: translateX(0.25rem);
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .animate-fade-in-up {
    animation: fadeInUp 0.6s ease-out forwards;
  }
}
</style>
