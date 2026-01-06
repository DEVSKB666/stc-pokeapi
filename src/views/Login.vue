<template>
  <div class="min-h-screen flex justify-center items-center bg-gray-900">
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-[500px] p-10">

      <div class="flex items-center mb-6">
        <p class="bg-blue-500 w-10 h-10 flex items-center justify-center rounded-xl mr-3 text-white font-bold text-xl">S
        </p>
        <h1 class="font-bold text-3xl text-gray-800">เข้าสู่ระบบ</h1>
      </div>

      <div class="space-y-2">
        <div>
          <label class="text-gray-700 block text-sm font-medium mb-2">Username</label>
          <input type="text" class="input w-full p-3 border rounded-lg" name="username" required>
        </div>

        <div>
          <label class="text-gray-700 block text-sm font-medium mb-2">Password</label>
          <input type="password" class="input w-full p-3 border rounded-lg" name="password" required>
        </div>
      </div>

      <div class="mt-8">
        <button type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200">
          Login
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
</script>
