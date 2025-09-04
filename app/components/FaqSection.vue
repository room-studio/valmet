<template>
  <section class="py-16 bg-gray-50">
    <div class="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
      <h2 class="text-2xl sm:text-3xl lg:text-4xl font-black text-center mb-12 lg:mb-16 text-gray-900">
        PREGUNTAS FRECUENTES
      </h2>

      <div class="max-w-4xl mx-auto space-y-6">
        <div v-for="(faq, index) in faqs" :key="index" class="bg-white rounded-2xl shadow-lg overflow-hidden">
          <button 
            @click="$emit('toggle-faq', index)"
            class="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <h3 class="text-xl font-bold text-gray-900">{{ faq.question }}</h3>
            <span 
              class="text-2xl text-blue-600 transform transition-transform"
              :class="{ 'rotate-45': openFaq === index }"
            >
              +
            </span>
          </button>
          <div v-show="openFaq === index" class="px-8 pb-6">
            <p class="text-gray-700 leading-relaxed">{{ faq.answer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  openFaq: number
}

defineProps<Props>()
defineEmits<{
  'toggle-faq': [index: number]
}>()

const faqs = [
  {
    question: '¿QUÉ ES EL ESCANEO LÁSER 3D?',
    answer: 'El escaneo láser 3D es una tecnología que permite digitalizar con gran precisión objetos, superficies o espacios físicos, transformándolos en un modelo tridimensional. Para lograrlo, el escáner emite un haz láser que mide millones de puntos en el entorno, generando una nube de puntos que reproduce cada detalle con exactitud. Este proceso es rápido, seguro y versátil, lo que lo convierte en una herramienta esencial en sectores como la ingeniería, arquitectura, automoción, arte, cine, salud y educación.'
  },
  {
    question: '¿QUÉ ES UN ESTUDIO MEDIANTE ESCANEO LÁSER 3D?',
    answer: 'Un estudio mediante escaneo láser 3D consiste en la aplicación práctica de la tecnología de escaneo para analizar, registrar y documentar objetos, espacios o estructuras con un nivel de detalle milimétrico. Implica un levantamiento completo y sistemático, donde el equipo especializado recorre el objeto o el entorno desde distintos ángulos. El resultado es una nube de puntos precisa, que posteriormente se procesa en software especializado para generar planos, modelos digitales, reconstrucciones o simulaciones.'
  },
  {
    question: '¿CÓMO FUNCIONA UN ESCÁNER LÁSER 3D?',
    answer: 'Un escáner láser proyecta un rayo sobre el objeto o superficie. El tiempo que tarda el láser en regresar al dispositivo permite calcular la distancia exacta de cada punto. Al repetirse este proceso millones de veces por segundo, se crea una representación digital conocida como nube de puntos, que luego puede convertirse en modelos 3D, planos CAD o prototipos listos para impresión 3D.'
  }
]
</script>