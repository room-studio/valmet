<template>
  <section class="py-16 bg-gray-900">
    <div class="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 text-center">
      <!-- Logo -->
      <div class="mb-12">
        <img src="https://placehold.co/300x100/1e40af/ffffff?text=VALMET" alt="VALMET" class="h-20 mx-auto" />
      </div>

      <!-- Office Addresses -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 text-white">
        <div v-for="office in offices" :key="office.title">
          <h4 class="font-bold mb-4">{{ office.title }}</h4>
          <div class="text-sm text-gray-300" v-html="office.address"></div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="mt-12 pt-8 border-t border-gray-700 text-center">
        <p class="text-sm text-gray-400">
          © 2024 Valmet Technologies. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const offices = [
  {
    title: 'OFICINA PRINCIPAL',
    address: `
      Valmet Technologies Oy<br>
      Keilasatama 5<br>
      02150 Espoo, Finland<br>
      Tel: +358 10 672 0000
    `
  },
  {
    title: 'AMÉRICA LATINA',
    address: `
      Valmet do Brasil Ltda.<br>
      Rua Verbo Divino, 1488<br>
      04719-904 São Paulo, Brasil<br>
      Tel: +55 11 2102 9700
    `
  },
  {
    title: 'CONTACTO GLOBAL',
    address: `
      info@valmet.com<br>
      www.valmet.com<br>
      Soporte 24/7<br>
      +358 10 672 0000
    `
  }
]
</script>