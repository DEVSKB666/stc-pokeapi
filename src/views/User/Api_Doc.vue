<template>
  <div class="min-h-screen flex justify-center items-center p-6 bg-gray-900">

    <div v-if="loading" class="text-white">
      กำลังโหลด...
    </div>
    <div class="grid md:grid-cols-6 gap-6">
      <div v-for="(pokemon, index) in pokemonList" :key="index" class="card card-pad bg-gray-800 text-white p-3 rounded-lg shadow-lg
      hover:bg-gray-700 transition">
        <div class="mt-2 text-center">
          <h1 class="text-2xl font-bold text-yellow-500">POKEAPI</h1>
        </div>
        <div class="mt-2 text-center">
          <h2 class="text-xl font-bold text-red-300">{{ pokemon.name }}</h2>
          <p class="mt-1 text-gray-400">{{ index + 1 }}</p>
        </div>
        <div class="mt-2 flex items-center justify-center">
          <img :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`" alt=""
            srcset="" class="w-32 h-32">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

const pokemonList = ref([]);
const loading = ref(true);

const fetchPokemon = async () => {
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
    const data = await response.json();

    pokemonList.value = data.results;
  } catch (error) {
    console.error("ดึงข้อมูลไม่ได้", error)
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchPokemon();
});

</script>
