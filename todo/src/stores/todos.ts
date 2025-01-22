import { ref, onMounted } from 'vue';
import { defineStore, acceptHMRUpdate } from 'pinia';

interface IToDo {
  text: string;
  complete: boolean;
}

const DEBUGGING = import.meta.env.DEV;

export const useToDosStore = defineStore('todos', () => {
  const toDos = ref<IToDo[]>([]);

  function getToDosFromLocalStorage() {
    const savedToDos = localStorage.getItem('todos');

    if (savedToDos === null) {
      if (DEBUGGING) {
        console.warn('No tasks are saved in localStorage since before.');
      }
      return;
    }

    // Convert from text format to object
    toDos.value = JSON.parse(savedToDos);

    if (DEBUGGING) {
      console.log('Following values are stored in localStorage');
      console.table(toDos.value);
    }
  }

  function saveToDosToLocalStorage() {
    const stringified = JSON.stringify(toDos.value);
    localStorage.setItem('todos', stringified);

    if (DEBUGGING) {
      console.log('Saved following values in localStorage');
      console.table(toDos.value);
    }
  }

  function addNewToDo(text: string, complete: boolean): void {
    toDos.value.push({ text, complete });

    saveToDosToLocalStorage();
  }

  onMounted(() => {
    getToDosFromLocalStorage();
  });

  return { toDos, addNewToDo };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useToDosStore, import.meta.hot));
}
