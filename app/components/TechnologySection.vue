<template>
  <section class="relative py-24 bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
    <div class="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
    <div class="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <!-- Left: Content -->
        <div class="parallax-slide-left">
          <div class="mb-8">
            <div class="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span>Innovación Tecnológica</span>
            </div>
            <h2 class="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
              <span class="font-light">Tecnología de</span><br>
              <span class="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Vanguardia</span>
            </h2>
            <div class="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mb-8"></div>
          </div>

          <div class="space-y-6 mb-8">
            <p class="text-lg text-gray-600 leading-relaxed">
              El sistema NimbleTrack representa la evolución de la tecnología de escaneo láser,
              combinando precisión milimétrica con portabilidad excepcional para transformar
              la manera en que capturamos y analizamos el mundo físico.
            </p>
            <p class="text-lg text-gray-600 leading-relaxed">
              Diseñado específicamente para profesionales que demandan resultados confiables
              y eficiencia operativa superior en sus procesos de medición y control de calidad más exigentes.
            </p>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 gap-6 mb-8">
            <div class="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20">
              <div class="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
              <div class="text-sm text-gray-600">Precisión</div>
            </div>
            <div class="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20">
              <div class="text-3xl font-bold text-purple-600 mb-2">5.2kg</div>
              <div class="text-sm text-gray-600">Peso Total</div>
            </div>
          </div>

          <!-- CTA -->
          <div class="flex flex-wrap gap-4">
            <button class="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
              Ver Especificaciones
            </button>
            <button class="bg-white/80 backdrop-blur-sm text-gray-700 px-6 py-3 rounded-xl font-medium border border-gray-200 hover:bg-white transition-all duration-300">
              Descargar Brochure
            </button>
          </div>
        </div>

        <!-- Right: Image with floating elements -->
        <div class="relative parallax-slide-right">
          <div class="relative">
            <!-- Main image container -->
            <div class="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border border-gray-100">
              <img src="https://placehold.co/600x400/f8fafc/3b82f6?text=NimbleTrack+Technology" alt="Tecnología NimbleTrack" class="w-full h-auto rounded-2xl" />

              <!-- Floating elements -->
              <div class="absolute -top-6 -left-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-2xl shadow-xl">
                <div class="flex items-center space-x-3">
                  <div class="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <div>
                    <div class="text-sm font-semibold">En Línea</div>
                    <div class="text-xs opacity-80">Sistema Activo</div>
                  </div>
                </div>
              </div>

              <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div class="text-center">
                  <div class="text-2xl font-bold text-gray-900 mb-1">4h</div>
                  <div class="text-sm text-gray-500">Autonomía</div>
                  <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div class="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full" style="width: 85%"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Background glow -->
            <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
</style>