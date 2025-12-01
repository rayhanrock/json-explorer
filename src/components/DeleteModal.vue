<script setup>
import { computed } from "vue";

const props = defineProps({
  pathToDelete: {
    type: Array,
    default: null,
  },
});

const emit = defineEmits(["close", "confirm"]);

const nodeToDeleteName = computed(() => {
  if (!props.pathToDelete) return "";
  return props.pathToDelete[props.pathToDelete.length - 1];
});
</script>

<template>
  <div class="modal-overlay">
    <div
      class="bg-white p-6 rounded-xl shadow-2xl w-full max-w-sm border border-red-100"
    >
      <h3 class="font-semibold text-lg text-red-600 mb-2">Delete node</h3>
      <p class="text-xs text-gray-500 mb-4">
        This action cannot be undone. The selected node and its children (if
        any) will be removed from the JSON.
      </p>
      <p class="text-sm mb-6">
        You are about to delete:
        <span
          class="font-mono font-semibold bg-red-50 text-red-700 px-2 py-1 rounded border border-red-100"
          >{{ nodeToDeleteName }}</span
        >
      </p>
      <div class="flex justify-end gap-3">
        <button
          @click="$emit('close')"
          class="px-5 py-2 text-gray-600 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          @click="$emit('confirm')"
          class="px-5 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
        >
          Delete Permanently
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}
</style>
