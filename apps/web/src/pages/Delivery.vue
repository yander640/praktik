<template>
  <div class="py-16">
    <div class="container-custom">
      <!-- Breadcrumbs -->
      <Breadcrumbs />

      <h1 class="text-4xl font-bold text-center mb-12">Доставка и оплата</h1>
      
      <div class="max-w-4xl mx-auto">
        <!-- Delivery methods -->
        <div class="mb-12">
          <h2 class="text-2xl font-bold mb-6">Способы доставки</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">Курьерская доставка</h3>
              <p class="text-gray-600 mb-2">Доставка до двери в удобное для вас время.</p>
              <p class="text-sm text-gray-500">от 500 ₽ (бесплатно от 50 000 ₽)</p>
            </div>
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">Самовывоз</h3>
              <p class="text-gray-600 mb-2">Заберите заказ из нашего магазина.</p>
              <p class="text-sm text-gray-500">Бесплатно</p>
            </div>
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">Транспортная компания</h3>
              <p class="text-gray-600 mb-2">Доставка в регионы через ТК.</p>
              <p class="text-sm text-gray-500">По тарифам ТК</p>
            </div>
            <div class="card p-6">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 class="font-bold text-lg mb-2">Сборка и установка</h3>
              <p class="text-gray-600 mb-2">Профессиональная сборка мебели.</p>
              <p class="text-sm text-gray-500">от 10% от стоимости</p>
            </div>
          </div>
        </div>

        <!-- Delivery times -->
        <div class="card p-6 mb-12">
          <h2 class="text-2xl font-bold mb-4">Сроки доставки</h2>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="border-b">
                  <th class="text-left py-3 px-4 font-semibold">Регион</th>
                  <th class="text-left py-3 px-4 font-semibold">Срок доставки</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b">
                  <td class="py-3 px-4">Москва и МО</td>
                  <td class="py-3 px-4">1-3 рабочих дня</td>
                </tr>
                <tr class="border-b">
                  <td class="py-3 px-4">Санкт-Петербург</td>
                  <td class="py-3 px-4">3-5 рабочих дней</td>
                </tr>
                <tr class="border-b">
                  <td class="py-3 px-4">Другие регионы</td>
                  <td class="py-3 px-4">5-14 рабочих дней</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Payment methods -->
        <div class="mb-12">
          <h2 class="text-2xl font-bold mb-6">Способы оплаты</h2>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="card p-6 text-center">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 class="font-bold">Банковская карта</h3>
              <p class="text-sm text-gray-500 mt-2">Онлайн на сайте</p>
            </div>
            <div class="card p-6 text-center">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 class="font-bold">При получении</h3>
              <p class="text-sm text-gray-500 mt-2">Картой или наличными</p>
            </div>
            <div class="card p-6 text-center">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 class="font-bold">Безналичный расчет</h3>
              <p class="text-sm text-gray-500 mt-2">Для юридических лиц</p>
            </div>
          </div>
        </div>

        <!-- Important info -->
        <div class="card p-6 bg-yellow-50 border-yellow-200">
          <h2 class="text-xl font-bold mb-4 text-yellow-800">Важная информация</h2>
          <ul class="space-y-2 text-yellow-700">
            <li class="flex items-start gap-2">
              <span class="text-yellow-500">•</span>
              <span>Перед доставкой мы свяжемся с вами для уточнения времени</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-yellow-500">•</span>
              <span>При получении проверьте целостность упаковки и комплектность</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-yellow-500">•</span>
              <span>Гарантия распространяется на все товары в течение 5 лет</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="text-yellow-500">•</span>
              <span>Возврат возможен в течение 14 дней при сохранении товарного вида</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue';
</script>