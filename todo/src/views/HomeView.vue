<script setup lang="ts">

 import { ref } from 'vue';

const todos = ref<string[]>([]);

const todoName = ref('');

function addTodo() {
  todos.value.push(toDoName.value);
}

</script>

<template>
  <main>
    <input type="text" v-model="todoName" @keyup.enter="addTodo" />
    <button @click="addTodo">Add to do</button>
  </main>
</template>
