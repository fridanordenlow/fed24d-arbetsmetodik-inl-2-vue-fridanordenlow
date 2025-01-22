<script setup lang="ts">
defineProps({
    toDoText: { type: String, required: true },
    complete: { type: Boolean, default: false },
});
</script>

<template>
    <div :class="{ completed: complete }">{{ toDoText }}</div>
</template>

<style scoped>
  .completed {
    text-decoration: line-through;
  }
</style>