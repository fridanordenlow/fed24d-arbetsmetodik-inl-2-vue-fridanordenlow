import { ref, onMounted } from 'vue';
import { defineStore, acceptHMRUpdate } from 'pinia';

interface IToDo {
  id: number;
  text: string;
  complete: boolean;
}

const DEBUGGING = import.meta.env.DEV;
const nextId = ref(0);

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

    nextId.value = Math.max(...toDos.value.map(todo => todo.id));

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
    nextId.value += 1;

    toDos.value.push({ text, complete, id: nextId.value });

    saveToDosToLocalStorage();
  }

  function deleteToDo(id: number): void {
    // Find index for todo with matching id
    const index = toDos.value.findIndex(todo => todo.id === id);

    if (index !== -1) {
      // Remove todo from array, 1 = number of elemets to remove from array
      toDos.value.splice(index, 1);
      // Update localStorage
      saveToDosToLocalStorage();
    }
  }

  function toggleToDoState(id: number, isComplete: boolean): void {
    const item = toDos.value.find(todo => todo.id === id);
    if (item) {
      item.complete = isComplete;
      saveToDosToLocalStorage();
    }
  }

  onMounted(() => {
    getToDosFromLocalStorage();
  });

  return { toDos, addNewToDo, deleteToDo, toggleToDoState };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useToDosStore, import.meta.hot));
}
