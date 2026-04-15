<template>
  <div class="py-16">
    <div class="container-custom">
      <!-- Breadcrumbs -->
      <Breadcrumbs />

      <h1 class="text-4xl font-bold text-center mb-12">Контакты</h1>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <div class="card p-8">
          <h2 class="text-2xl font-bold mb-6">Свяжитесь с нами</h2>
          <div class="space-y-4">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p class="font-semibold">Телефон</p>
                <a href="tel:+74951234567" class="text-primary-600 hover:text-primary-700 transition-colors">+7 (495) 123-45-67</a>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p class="font-semibold">Email</p>
                <a href="mailto:info@vladimir-mebel.ru" class="text-primary-600 hover:text-primary-700 transition-colors">info@vladimir-mebel.ru</a>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p class="font-semibold">Адрес</p>
                <a href="https://yandex.ru/maps/?text=Москва,ул.Мебельная,1" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:text-primary-700 transition-colors">г. Москва, ул. Мебельная, д. 1</a>
              </div>
            </div>
          </div>
        </div>
        <div class="card p-8">
          <h2 class="text-2xl font-bold mb-6">Часы работы</h2>
          <div class="space-y-2">
            <div class="flex justify-between"><span>Понедельник - Пятница</span><span>9:00 - 20:00</span></div>
            <div class="flex justify-between"><span>Суббота</span><span>10:00 - 18:00</span></div>
            <div class="flex justify-between"><span>Воскресенье</span><span>11:00 - 17:00</span></div>
          </div>
        </div>
      </div>

      <!-- Yandex Map -->
      <div class="card p-0 overflow-hidden mb-12">
        <div class="h-96 w-full">
          <iframe 
            src="https://yandex.ru/map-widget/v1/?ll=37.617635%2C55.755814&z=12&text=Москва,ул.Мебельная,1" 
            width="100%" 
            height="100%" 
            frameborder="0" 
            allowfullscreen="true"
            style="position:relative;"
            title="Карта проезда"
          ></iframe>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="card p-8 max-w-2xl mx-auto">
        <h2 class="text-2xl font-bold mb-6 text-center">Напишите нам</h2>
        <form @submit.prevent="submitForm" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Ваше имя *</label>
              <input 
                v-model="form.name"
                type="text" 
                class="input w-full"
                placeholder="Иван Иванов"
                required
              />
              <p v-if="errors.name" class="text-red-500 text-sm mt-1">{{ errors.name }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <input 
                v-model="form.email"
                type="email" 
                class="input w-full"
                placeholder="ivan@example.com"
                required
              />
              <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
            <input 
              v-model="form.phone"
              type="tel" 
              class="input w-full"
              placeholder="+7 (999) 123-45-67"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Сообщение *</label>
            <textarea 
              v-model="form.message"
              rows="5" 
              class="input w-full resize-none"
              placeholder="Ваш вопрос или пожелание..."
              required
            ></textarea>
            <p v-if="errors.message" class="text-red-500 text-sm mt-1">{{ errors.message }}</p>
          </div>
          <div class="text-center">
            <button 
              type="submit" 
              class="btn btn-primary px-8 py-3"
              :disabled="loading"
            >
              <span v-if="loading">Отправка...</span>
              <span v-else>Отправить сообщение</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue';
import { sendContactMessage, type ContactFormData } from '@/api/contact';
import { useNotificationStore } from '@/stores/notification';

const notificationStore = useNotificationStore();

const form = reactive<ContactFormData>({
  name: '',
  email: '',
  phone: '',
  message: '',
});

const errors = reactive<Record<string, string>>({});
const loading = ref(false);

function validateForm(): boolean {
  let isValid = true;
  errors.name = '';
  errors.email = '';
  errors.message = '';

  if (!form.name.trim()) {
    errors.name = 'Введите ваше имя';
    isValid = false;
  } else if (form.name.trim().length < 2) {
    errors.name = 'Имя должно содержать минимум 2 символа';
    isValid = false;
  }

  if (!form.email.trim()) {
    errors.email = 'Введите email';
    isValid = false;
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Введите корректный email';
    isValid = false;
  }

  if (!form.message.trim()) {
    errors.message = 'Введите сообщение';
    isValid = false;
  } else if (form.message.trim().length < 10) {
    errors.message = 'Сообщение должно содержать минимум 10 символов';
    isValid = false;
  }

  return isValid;
}

async function submitForm() {
  if (!validateForm()) {
    return;
  }

  loading.value = true;

  try {
    const response = await sendContactMessage(form);
    
    if (response.success) {
      notificationStore.showSuccess(
        'Сообщение отправлено',
        'Мы свяжемся с вами в ближайшее время'
      );
      
      // Reset form
      form.name = '';
      form.email = '';
      form.phone = '';
      form.message = '';
    } else {
      notificationStore.showError('Ошибка', 'Не удалось отправить сообщение');
    }
  } catch (error) {
    notificationStore.showError('Ошибка', 'Произошла ошибка при отправке сообщения');
  } finally {
    loading.value = false;
  }
}
</script>
