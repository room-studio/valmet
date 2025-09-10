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
          © 2025 Valmet S.A.C. Todos los derechos reservados.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const offices = [
  {
    title: 'Ramiro Valencia',
    address: `
    ramiro.valencia@valmet.com.pe<br>
    +51 959 924 520<br>
    Grupo Zonal Nº19, Mz. 2 Lote 1<br>
    Zona D C.P. S.R. Pachacutec<br>
    Cerro Colorado, Arequipa
    `
  },
  {
    title: 'Amelia Alvis',
    address: `
    a.alvis@valmet.com.pe<br>
    +51 952 714 708<br>
    Grupo Zonal Nº19, Mz. 2 Lote 1<br>
    Zona D C.P. S.R. Pachacutec<br>
    Cerro Colorado, Arequipa
    `
  },
  {
    title: 'Irma Chicata',
    address: `
irma.chicata@valmet.com.pe<br>
+51 959 648 749<br>
Grupo Zonal Nº19, Mz. 2 Lote 1<br>
Zona D C.P. S.R. Pachacutec<br>
Cerro Colorado, Arequipa
    `
  }
]
</script>