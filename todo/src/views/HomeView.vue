<script setup lang="ts">
import { ref } from 'vue';

const toDos = ref<string[]>([]);

const toDoName = ref('');

function addToDo() {
  toDos.value.push(toDoName.value);
}
</script>

<template>
  <main>
    <div>
      <ul v-if="toDos.length > 0">
        <li v-for="(toDo, index) in toDos" :key="index">
          {{ toDo }}
        </li>
      </ul>
      <p v-if="toDos.length === 0">You are finished with all your tasks!</p>
    </div>

    <input type="text" v-model="toDoName" @keyup.enter="addToDo" />
    <button @click="addToDo">Add task</button>
  </main>
</template>
