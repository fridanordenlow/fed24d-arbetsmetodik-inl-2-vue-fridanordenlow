<script setup lang="ts">
import { ref } from 'vue';
import { useToDosStore } from '@/stores/todos';
// import { useToDosStore } from '..//stores/todos.ts';

const props = defineProps({
    id: { type: Number, required: true },
    toDoText: { type: String, required: true },
    complete: { type: Boolean, default: false },
});

const emit = defineEmits(['taskCompleted']);

const toDoStore = useToDosStore();

const isDone = ref(props.complete);

function toggleCompleteState() {
    isDone.value = !isDone.value;

    if (isDone.value) {
      emit('taskCompleted');
    }

    toDoStore.toggleToDoState(props.id, isDone.value);
}

function deleteToDo() {
  toDoStore.deleteToDo(props.id);
}

</script>

<template>
  <h2>Your tasks:</h2>
    <div class="todo-container">
      <div :class="{ completed: isDone }" class="todo-item">- {{ toDoText }}</div>
      <button @click="toggleCompleteState" class="toggle-btn">
        <span v-if="isDone">Uncheck as done</span>
        <span v-if="!isDone">Check as done</span>
      </button>
      <button @click="deleteToDo" class="delete-btn">Delete</button>
    </div>
</template>

<style scoped>
.todo-container {
  @apply flex flex-row gap-4 p-4 max-w-lg;
}

.todo-item {
  @apply flex items-center justify-between gap-4 bg-gray-800 p-3 rounded-md shadow-md;
}

.toggle-btn,
.delete-btn {
  @apply px-3 py-1 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300;
  max-width: 100px;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}

.delete-btn {
  @apply bg-red-500 hover:bg-red-600 focus:ring-red-300;
}

.completed {
  @apply line-through text-gray-500;
}
</style>