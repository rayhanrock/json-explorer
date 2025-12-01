<script setup>
defineProps({
  canUndo: Boolean,
  canRedo: Boolean,
});
defineEmits(["open-import", "undo", "redo"]);
</script>

<template>
  <header class="py-3 flex items-center justify-between">
    <div class="flex items-baseline gap-2">
      <h1 class="text-lg font-semibold text-gray-800 tracking-tight">
        JSON Explorer
      </h1>
    </div>

    <div class="flex items-center gap-2">
      <button
        @click="$emit('undo')"
        :disabled="!canUndo"
        class="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        title="Undo"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M3 7v6h6" />
          <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
        </svg>
        Undo
      </button>

      <button
        @click="$emit('redo')"
        :disabled="!canRedo"
        class="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        title="Redo"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21 7v6h-6" />
          <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
        </svg>
        Redo
      </button>

      <button
        @click="$emit('open-import')"
        class="inline-flex items-center gap-1 bg-green-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-green-700 active:bg-green-800 transition-colors shadow-sm ml-2"
      >
        <span>Import JSON</span>
      </button>
    </div>
  </header>
</template>
