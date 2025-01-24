<script setup lang="ts">
import { ref } from 'vue';
import { useToDosStore } from '..//stores/todos.ts';

const props = defineProps({
    id: { type: Number, required: true },
    toDoText: { type: String, required: true },
    complete: { type: Boolean, default: false },
});

const emit = defineEmits(['taskCompleted']);

const toDoStore = useToDosStore();

const isDone = ref(props.complete);

// Byt namn till toddleCompletedState
function toggleCompleteState() {
    isDone.value = !isDone.value;

    if (isDone.value) {
      emit('taskCompleted');
    }

    toDoStore.toggleToDoState(props.id, isDone.value);
}

</script>

<template>
    <div class="grid grid-cols-2 gap-2">
      <div :class="{ completed: isDone }" >{{ toDoText }}</div>
      <button @click="toggleCompleteState">
        <span v-if="isDone">Uncheck as done</span>
        <span v-if="!isDone">Check as done</span>
      </button>
    </div>
</template>

<style scoped>
  .completed {
    @apply line-through;
  }
</style>