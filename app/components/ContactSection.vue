<template>
  <section id="contact-section" class="py-16 bg-blue-600">
    <div class="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
      <div class="max-w-2xl mx-auto parallax-fade-in">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-black text-center mb-8 text-white">
          SOLICITA INFORMACIÓN
        </h2>
        <p class="text-center text-white mb-12 text-lg">
          Completa el formulario y nos pondremos en contacto contigo para brindarte más información sobre
          nuestros servicios de escaneo 3D.
        </p>

        <form @submit.prevent="$emit('submit-form')" class="bg-white rounded-2xl p-8 shadow-2xl parallax-scale">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label for="nombres" class="block text-sm font-bold text-gray-700 mb-2">NOMBRES Y APELLIDOS *</label>
              <input 
                type="text" 
                id="nombres" 
                v-model="form.nombres" 
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Ingresa tu nombre completo"
              >
            </div>
            <div>
              <label for="empresa" class="block text-sm font-bold text-gray-700 mb-2">EMPRESA *</label>
              <input 
                type="text" 
                id="empresa" 
                v-model="form.empresa" 
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Nombre de tu empresa"
              >
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label for="telefono" class="block text-sm font-bold text-gray-700 mb-2">TELÉFONO *</label>
              <input 
                type="tel" 
                id="telefono" 
                v-model="form.telefono" 
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="+1 234 567 8900"
              >
            </div>
            <div>
              <label for="email" class="block text-sm font-bold text-gray-700 mb-2">EMAIL *</label>
              <input 
                type="email" 
                id="email" 
                v-model="form.email" 
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="tu@email.com"
              >
            </div>
          </div>
<!-- 
          <div class="mb-6">
            <label for="mensaje" class="block text-sm font-bold text-gray-700 mb-2">MENSAJE (OPCIONAL)</label>
            <textarea 
              id="mensaje" 
              v-model="form.mensaje" 
              rows="4"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              placeholder="Cuéntanos más sobre tu proyecto o necesidades específicas..."
            ></textarea>
          </div> -->

          <button 
            type="submit" 
            :disabled="isSubmitting"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="!isSubmitting">ENVIAR SOLICITUD</span>
            <span v-else>ENVIANDO...</span>
          </button>

          <div 
            v-if="submitMessage" 
            class="mt-4 p-4 rounded-lg"
            :class="submitSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
          >
            {{ submitMessage }}
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  form: {
    nombres: string
    empresa: string
    telefono: string
    email: string
    //mensaje: string
  }
  isSubmitting: boolean
  submitMessage: string
  submitSuccess: boolean
}

defineProps<Props>()
defineEmits<{
  'submit-form': []
}>()
</script>