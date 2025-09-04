<template>
  <section class="py-16 bg-blue-600">
    <div class="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-black text-center mb-12 lg:mb-16 text-white parallax-fade-in">
        ESPECIFICACIONES TÉCNICAS
      </h2>

      <div class="bg-white rounded-2xl overflow-hidden shadow-2xl parallax-scale">
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <!-- Main Specifications -->
          <div class="bg-blue-100 p-8">
            <h3 class="text-xl font-bold mb-6 text-gray-900">CARACTERÍSTICAS PRINCIPALES</h3>
            <div class="space-y-4">
              <div v-for="spec in mainSpecs" :key="spec.label" class="flex justify-between border-b border-gray-200 pb-2">
                <span class="font-medium text-gray-700">{{ spec.label }}:</span>
                <span class="font-bold text-gray-900">{{ spec.value }}</span>
              </div>
            </div>
          </div>

          <!-- Technical Specifications -->
          <div class="bg-gray-100 p-8">
            <h3 class="text-xl font-bold mb-6 text-gray-900">ESPECIFICACIONES TÉCNICAS</h3>
            <div class="space-y-4">
              <div v-for="spec in techSpecs" :key="spec.label" class="flex justify-between border-b border-gray-200 pb-2">
                <span class="font-medium text-gray-700">{{ spec.label }}:</span>
                <span class="font-bold text-gray-900">{{ spec.value }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const mainSpecs = [
  { label: 'Precisión de medición', value: '±0.025mm' },
  { label: 'Velocidad de captura', value: '1.3M puntos/seg' },
  { label: 'Rango de trabajo', value: '0.6m - 6m' },
  { label: 'Campo de visión', value: '360° x 300°' },
  { label: 'Peso del equipo', value: '5.2kg' },
  { label: 'Autonomía de batería', value: '4 horas' }
]

const techSpecs = [
  { label: 'Tecnología láser', value: 'Clase 1' },
  { label: 'Longitud de onda', value: '905nm' },
  { label: 'Conectividad', value: 'WiFi, Ethernet, USB' },
  { label: 'Almacenamiento', value: '256GB SSD' },
  { label: 'Formatos de salida', value: 'PLY, XYZ, E57, LAS' },
  { label: 'Certificaciones', value: 'CE, FCC, IC' }
]
</script>