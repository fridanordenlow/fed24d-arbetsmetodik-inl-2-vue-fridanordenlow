<script setup lang="ts">
import { ref } from 'vue';
import SingleToDo from './SingleToDo.vue';
import { useToDosStore } from '..//stores/todos.ts';
import { storeToRefs } from 'pinia';

const toDoStore = useToDosStore();
// const toDos = ref<string[]>([]);
const { toDos } = storeToRefs(toDoStore);

const toDoName = ref('');

function addToDo() {
  if (toDoName.value.trim()) { // Check that input is not empty
    toDoStore.addNewToDo(toDoName.value, false);
    // toDos.value.push(toDoName.value);
    toDoName.value = ''; // Empty input after task is added
  }
}
</script>

<template>
  <main>
    <div>
      <div v-if="toDos.length > 0" v-for="(toDo, index) in toDos" :key="index">
        <SingleToDo :toDoText="toDo.text" :complete="toDo.complete" :id="toDo.id" />
      </div>
      <p v-if="toDos.length === 0">You are finished with all your tasks!</p>
    </div>

    <input type="text" v-model="toDoName" @keyup.enter="addToDo" />
    <button @click="addToDo">Add task</button>
  </main>
</template>
