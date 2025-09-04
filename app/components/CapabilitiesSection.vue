<template>
  <section class="relative py-24 bg-white overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute inset-0 bg-dot-pattern"></div>
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-20 parallax-fade-in">
        <div class="inline-flex items-center space-x-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <span class="w-2 h-2 bg-blue-400 rounded-full"></span>
          <span>Tecnología Avanzada</span>
        </div>
        <h2 class="text-4xl lg:text-6xl font-light text-gray-900 mb-6">
          <span class="font-light">Escanea</span>
          <span class="font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">Todo</span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Tecnología láser de precisión que captura cada detalle con exactitud milimétrica,
          transformando la manera en que documentas y analizas el mundo físico.
        </p>
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
        <!-- Left: Image -->
        <div class="relative parallax-slide-left">
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl blur-2xl"></div>
            <div class="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 border border-gray-200">
              <img src="https://placehold.co/600x400/f1f5f9/3b82f6?text=Scanner+in+Action" alt="Escáner en acción" class="w-full h-auto rounded-2xl shadow-lg" />
              
              <!-- Floating metrics -->
              <div class="absolute -top-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                <div class="text-center">
                  <div class="text-3xl font-bold text-blue-600 mb-1">360°</div>
                  <div class="text-sm text-gray-500">Cobertura</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Features -->
        <div class="space-y-8 parallax-slide-right">
          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Icon name="heroicons:bolt" class="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Alta Precisión</h3>
              <p class="text-gray-600">Mediciones exactas con tolerancia de ±0.025mm para los estándares más exigentes.</p>
            </div>
          </div>

          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Icon name="heroicons:device-phone-mobile" class="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Portabilidad Avanzada</h3>
              <p class="text-gray-600">Equipo ligero y versátil que se adapta a cualquier entorno de trabajo industrial.</p>
            </div>
          </div>

          <div class="flex items-start space-x-4">
            <div class="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <Icon name="heroicons:check-circle" class="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-900 mb-2">Eficiencia Superior</h3>
              <p class="text-gray-600">Captura de 1.3M puntos por segundo para proyectos complejos en tiempo récord.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Capabilities Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 parallax-stagger">
        <div v-for="capability in capabilities" :key="capability.title" class="text-center group">
          <div :class="`w-16 h-16 bg-gradient-to-r ${capability.gradient} rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`">
            <Icon :name="capability.icon" class="w-8 h-8" :class="capability.iconColor" />
          </div>
          <h4 class="font-semibold text-gray-900 mb-1">{{ capability.title }}</h4>
          <p class="text-sm text-gray-500">{{ capability.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const capabilities = [
  {
    title: 'Mecanizado',
    description: 'Precisión industrial',
    icon: 'heroicons:cog-6-tooth',
    gradient: 'from-blue-100 to-blue-200',
    iconColor: 'text-blue-600'
  },
  {
    title: 'Vinculación Láser',
    description: 'Conexión precisa',
    icon: 'heroicons:link',
    gradient: 'from-purple-100 to-purple-200',
    iconColor: 'text-purple-600'
  },
  {
    title: 'Multifuncional',
    description: 'Versatilidad total',
    icon: 'heroicons:funnel',
    gradient: 'from-green-100 to-green-200',
    iconColor: 'text-green-600'
  },
  {
    title: 'Inspección Portátil',
    description: 'Movilidad completa',
    icon: 'heroicons:device-phone-mobile',
    gradient: 'from-orange-100 to-orange-200',
    iconColor: 'text-orange-600'
  },
  {
    title: 'Comparación CAD',
    description: 'Análisis avanzado',
    icon: 'heroicons:calculator',
    gradient: 'from-red-100 to-red-200',
    iconColor: 'text-red-600'
  },
  {
    title: 'Reacción Rápida',
    description: 'Ingeniería ágil',
    icon: 'heroicons:bolt',
    gradient: 'from-indigo-100 to-indigo-200',
    iconColor: 'text-indigo-600'
  },
  {
    title: 'Partes Industriales',
    description: 'Aplicación técnica',
    icon: 'heroicons:building-office',
    gradient: 'from-teal-100 to-teal-200',
    iconColor: 'text-teal-600'
  }
]
</script>

<style scoped>
.bg-dot-pattern {
  background-image: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23000000" fill-opacity="0.1"><circle cx="30" cy="30" r="2"/></g></g></svg>');
}
</style>