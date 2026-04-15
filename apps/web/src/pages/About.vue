<template>
  <div class="py-16">
    <div class="container-custom">
      <!-- Breadcrumbs -->
      <Breadcrumbs />

      <h1 class="text-4xl font-bold text-center mb-12">О компании Vladimir Mebel</h1>
      
      <div class="max-w-4xl mx-auto">
        <!-- Hero section -->
        <div class="card p-8 mb-8">
          <p class="text-xl text-gray-700 leading-relaxed">
            <strong class="text-gray-900">Vladimir Mebel</strong> — это производитель качественной мебели с более чем 20-летним опытом работы. Мы создаем мебель, которая сочетает в себе комфорт, стиль и долговечность, чтобы сделать ваш дом по-настоящему уютным.
          </p>
        </div>

        <!-- Mission -->
        <div class="mb-12">
          <h2 class="text-2xl font-bold mb-4">Наша миссия</h2>
          <p class="text-lg text-gray-700 leading-relaxed">
            Делать ваш дом уютнее, предлагая современные решения для любого интерьера. Мы верим, что качественная мебель должна быть доступна каждому, и стремимся создавать продукты, которые будут радовать вас долгие годы.
          </p>
        </div>

        <!-- Values -->
        <div class="mb-12">
          <h2 class="text-2xl font-bold mb-6">Наши ценности</h2>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">Качество</h3>
              <p class="text-gray-600">Используем только проверенные материалы и современные технологии производства.</p>
            </div>
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">Доступность</h3>
              <p class="text-gray-600">Предлагаем честные цены без переплат за бренд.</p>
            </div>
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 14.66V20a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2h2.34M20 14.66l-2.34 2.34A2 2 0 0017 18.34V20m3-5.34V6a2 2 0 00-2-2h-1.66M17 18.34V16a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m-6 0h12" />
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">Забота</h3>
              <p class="text-gray-600">Внимательно относимся к потребностям каждого клиента.</p>
            </div>
          </div>
        </div>

        <!-- Why us -->
        <div>
          <h2 class="text-2xl font-bold mb-6">Почему выбирают нас</h2>
          <div class="card p-6">
            <ul class="space-y-3">
              <li class="flex items-start gap-3">
                <svg class="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Собственное производство с современным оборудованием</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Гарантия на всю мебель до 5 лет</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Бесплатная доставка при заказе от 50 000 ₽</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Профессиональная сборка и установка</span>
              </li>
              <li class="flex items-start gap-3">
                <svg class="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Индивидуальный подход к каждому заказу</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue';
</script>