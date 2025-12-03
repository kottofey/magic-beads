import { reactive } from 'vue';
import { defineStore } from 'pinia';

const useBasketStore = defineStore('basket', () => {
  const basket = reactive({});

  return { basket };
});

export default useBasketStore;
