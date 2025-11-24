<script setup lang="ts">
import { ref } from 'vue';
import { useToDosStore } from '..//stores/todos.ts';
import { storeToRefs } from 'pinia';

import SingleToDo from './SingleToDo.vue';

const toDoStore = useToDosStore();
const { toDos } = storeToRefs(toDoStore);

const toDoName = ref('');
const showCompletedMessage = ref(false);

function addToDo() {
  if (toDoName.value.trim()) { // Check that input is not empty
    toDoStore.addNewToDo(toDoName.value, false);
    // toDos.value.push(toDoName.value);
    toDoName.value = ''; // Empty input after task is added
  }
}

function onTaskCompleted() {
  showCompletedMessage.value = true;
  setTimeout(clearMessage, 3000);
}

function clearMessage() {
  showCompletedMessage.value = false;
}
</script>

<template>
  <main>
    <div> <!-- + class="my-8" ? -->
      <input type="text" v-model="toDoName" @keyup.enter="addToDo" />
      <button @click="addToDo">Add task</button>

      <p v-if="showCompletedMessage">Well done, you finished one of your tasks!</p>

      <div v-if="toDos.length > 0" v-for="(toDo, index) in toDos" :key="index">
        <SingleToDo :toDoText="toDo.text" :complete="toDo.complete" :id="toDo.id" @task-completed="onTaskCompleted" />
      </div>

      <p v-if="toDos.length === 0">You are finished with all your tasks!</p>

    </div>
  </main>
</template>
