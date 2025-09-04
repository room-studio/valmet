<template>
  <section class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-20 parallax-fade-in">
        <div class="inline-flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <span class="w-2 h-2 bg-gray-500 rounded-full"></span>
          <span>Casos de Uso</span>
        </div>
        <h2 class="text-4xl lg:text-6xl font-light text-gray-900 mb-6">
          <span class="font-light">Aplicaciones</span><br>
          <span class="font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Industriales</span>
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Soluciones especializadas para cada sector, adaptándose a las necesidades específicas
          de tu industria con precisión y eficiencia incomparables.
        </p>
      </div>

      <!-- Applications Grid -->
      <div class="space-y-24">
        <!-- Quality Inspection -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-5 parallax-slide-left">
            <div class="relative">
              <!-- <div class="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-blue-600/10 rounded-3xl blur-2xl"></div> -->
              <!-- <div class="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 border border-blue-200"> -->
                <div class="mb-6">
                  <div class="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="heroicons:check-circle" class="w-8 h-8 text-white" />
                  </div>
                  <h3 class="text-3xl font-bold text-gray-900 mb-4">Inspección de Calidad</h3>
                  <p class="text-lg text-gray-600 leading-relaxed mb-6">
                    Verificación precisa de dimensiones y tolerancias en componentes manufacturados,
                    garantizando el cumplimiento de los estándares de calidad más exigentes del mercado.
                  </p>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span class="text-gray-700">Control dimensional automatizado</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span class="text-gray-700">Detección de defectos superficiales</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span class="text-gray-700">Reportes de conformidad ISO</span>
                  </div>
                </div>
              <!-- </div> -->
            </div>
          </div>

          <div class="lg:col-span-7 parallax-slide-right">
            <div class="relative">
              <div class="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-3xl blur-2xl"></div>
              <img src="https://placehold.co/700x400/f1f5f9/3b82f6?text=Quality+Inspection" alt="Inspección de calidad" class="relative w-full h-auto rounded-3xl shadow-2xl border border-gray-200" />
            </div>
          </div>
        </div>

        <!-- Reverse Engineering -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-7 lg:order-1 parallax-slide-left">
            <div class="relative">
              <div class="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-3xl blur-2xl"></div>
              <img src="https://placehold.co/700x400/f8fafc/8b5cf6?text=Reverse+Engineering" alt="Ingeniería inversa" class="relative w-full h-auto rounded-3xl shadow-2xl border border-gray-200" />
            </div>
          </div>

          <div class="lg:col-span-5 lg:order-2 parallax-slide-right">
            <div class="relative">
              <!-- <div class="absolute -inset-4 bg-gradient-to-r from-purple-500/10 to-purple-600/10 rounded-3xl blur-2xl"></div> -->
              <!-- <div class="relative bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8 border border-purple-200"> -->
                <div class="mb-6">
                  <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="heroicons:arrow-path" class="w-8 h-8 text-white" />
                  </div>
                  <h3 class="text-3xl font-bold text-gray-900 mb-4">Ingeniería Inversa</h3>
                  <p class="text-lg text-gray-600 leading-relaxed mb-6">
                    Captura completa de geometrías complejas para recrear modelos CAD precisos
                    de componentes existentes y optimizar diseños para la próxima generación.
                  </p>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span class="text-gray-700">Reconstrucción CAD automática</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span class="text-gray-700">Análisis de superficies complejas</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span class="text-gray-700">Optimización de diseños</span>
                  </div>
                </div>
              <!-- </div> -->
            </div>
          </div>
        </div>

        <!-- Industrial Design -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-5 parallax-slide-left">
            <div class="relative">
              <!-- <div class="absolute -inset-4 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-3xl blur-2xl"></div> -->
              <!-- <div class="relative bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 border border-green-200"> -->
                <div class="mb-6">
                  <div class="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4">
                    <Icon name="heroicons:building-office" class="w-8 h-8 text-white" />
                  </div>
                  <h3 class="text-3xl font-bold text-gray-900 mb-4">Diseño Industrial</h3>
                  <p class="text-lg text-gray-600 leading-relaxed mb-6">
                    Soporte integral en procesos de diseño y fabricación, desde la conceptualización
                    inicial hasta la validación final de productos industriales complejos.
                  </p>
                </div>

                <div class="space-y-4">
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span class="text-gray-700">Prototipado rápido</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span class="text-gray-700">Validación de diseños</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span class="text-gray-700">Optimización de procesos</span>
                  </div>
                </div>
              <!-- </div> -->
            </div>
          </div>

          <div class="lg:col-span-7 parallax-slide-right">
            <div class="relative">
              <div class="absolute inset-0 bg-gradient-to-r from-green-500/5 to-teal-500/5 rounded-3xl blur-2xl"></div>
              <img src="https://placehold.co/700x400/f0fdf4/10b981?text=Industrial+Design" alt="Diseño industrial" class="relative w-full h-auto rounded-3xl shadow-2xl border border-gray-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>