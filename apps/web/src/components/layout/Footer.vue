<template>
  <footer class="bg-gray-900 text-white">
    <div class="container-custom py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span class="text-xl font-bold">Vladimir Mebel</span>
          </div>
          <p class="text-gray-400 mb-4">
            Качественная мебель для вашего дома по доступным ценам. Работаем с 2010 года.
          </p>
          <div class="flex space-x-4">
            <a href="https://vk.com/vladimir_mebel" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white transition-colors" aria-label="ВКонтакте">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M15.073 2H8.93C5.1 2 2 5.095 2 8.918v6.164C2 18.905 5.1 22 8.93 22h6.143c3.83 0 6.93-3.095 6.93-6.918V8.918C22 5.095 18.9 2 15.073 2zM18.12 15.25c-.315.314-.66.474-1.018.474h-.064c-.373 0-.63-.19-.9-.44-.258-.24-.525-.47-.884-.47h-.01c-.36 0-.573.22-.855.47-.27.26-.57.44-.944.44h-.02c-.36 0-.704-.16-1.02-.474-1.265-1.17-2.085-2.82-2.574-4.364-.09-.28-.09-.474.064-.634.155-.16.424-.16.684-.16h2.12c.28 0 .48.12.574.375.54 1.41 1.19 2.154 1.44 2.154.135 0 .2-.07.2-.375V9.29c-.04-.67-.405-.97-.665-.97-.36 0-.72.24-1.08.6-.36.37-.63.47-.855.47h-.01c-.27 0-.48-.2-.48-.534 0-.444.315-1.154 1.035-1.844.585-.554 1.44-.934 2.34-.934h.01c.765 0 1.35.21 1.71.6.36.39.54.924.54 1.644v3.29c0 .375.09.534.27.534.22 0 .54-.16.9-.524.45-.47.765-1.164.945-1.934.045-.2.225-.32.45-.32h2.12c.36 0 .54.16.45.474-.27 1.054-.72 2.124-1.35 3.024-.36.524-.765 1.024-1.215 1.454z"/>
              </svg>
            </a>
            <a href="https://t.me/vladimir_mebel" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white transition-colors" aria-label="Telegram">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Catalog -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Каталог</h3>
          <ul class="space-y-2">
            <li><router-link to="/products?category=divany" class="text-gray-400 hover:text-white transition-colors">Диваны</router-link></li>
            <li><router-link to="/products?category=kresla" class="text-gray-400 hover:text-white transition-colors">Кресла</router-link></li>
            <li><router-link to="/products?category=stoly" class="text-gray-400 hover:text-white transition-colors">Столы</router-link></li>
            <li><router-link to="/products?category=stulya" class="text-gray-400 hover:text-white transition-colors">Стулья</router-link></li>
            <li><router-link to="/products?category=krovati" class="text-gray-400 hover:text-white transition-colors">Кровати</router-link></li>
            <li><router-link to="/products?category=shkafy" class="text-gray-400 hover:text-white transition-colors">Шкафы</router-link></li>
          </ul>
        </div>

        <!-- Information -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Информация</h3>
          <ul class="space-y-2">
            <li><router-link to="/about" class="text-gray-400 hover:text-white transition-colors">О компании</router-link></li>
            <li><router-link to="/delivery" class="text-gray-400 hover:text-white transition-colors">Доставка и оплата</router-link></li>
            <li><router-link to="/contacts" class="text-gray-400 hover:text-white transition-colors">Контакты</router-link></li>
          </ul>
        </div>

        <!-- Contacts -->
        <div>
          <h3 class="text-lg font-semibold mb-4">Контакты</h3>
          <ul class="space-y-2">
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+74951234567" class="text-gray-400 hover:text-white transition-colors">+7 (495) 123-45-67</a>
            </li>
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@vladimir-mebel.ru" class="text-gray-400 hover:text-white transition-colors">info@vladimir-mebel.ru</a>
            </li>
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <a href="https://yandex.ru/maps/?text=Москва,ул.Мебельная,1" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-white transition-colors">г. Москва, ул. Мебельная, 1</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>© 2024 Владимир-мебель. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>