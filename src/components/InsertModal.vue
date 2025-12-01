<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  parentPath: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["close", "confirm"]);

const keyName = ref("");
const valueType = ref("String"); // String, Number, Boolean, Object
const stringValue = ref("");
const numberValue = ref(0);
const booleanValue = ref(true);

const isValid = computed(() => {
  if (!keyName.value.trim()) return false;
  return true;
});

function onConfirm() {
  if (!isValid.value) return;

  let finalValue;
  switch (valueType.value) {
    case "String":
      finalValue = stringValue.value;
      break;
    case "Number":
      finalValue = Number(numberValue.value);
      break;
    case "Boolean":
      finalValue = booleanValue.value;
      break;
    case "Object":
      finalValue = {};
      break;
  }

  emit("confirm", { key: keyName.value, value: finalValue });
}
</script>

<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div
      class="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 border border-gray-200"
    >
      <h3 class="text-lg font-semibold mb-1 text-gray-900">Insert new node</h3>
      <p class="text-xs text-gray-500 mb-4">
        Add a new key/value pair under the selected parent in your JSON tree.
      </p>

      <div class="mb-3">
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Parent Path</label
        >
        <div
          class="text-xs text-gray-600 bg-gray-50 border border-dashed border-gray-200 px-2 py-1.5 rounded break-all"
        >
          {{ parentPath.join(" > ") }}
        </div>
      </div>

      <div class="mb-3">
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Key Name</label
        >
        <input
          v-model="keyName"
          type="text"
          class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. myNewKey"
          autofocus
        />
      </div>

      <div class="mb-3">
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Value Type</label
        >
        <select
          v-model="valueType"
          class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="String">String</option>
          <option value="Number">Number</option>
          <option value="Boolean">Boolean</option>
          <option value="Object">Object {}</option>
        </select>
      </div>

      <div v-if="valueType === 'String'" class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Value</label
        >
        <input
          v-model="stringValue"
          type="text"
          class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div v-if="valueType === 'Number'" class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Value</label
        >
        <input
          v-model="numberValue"
          type="number"
          class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div v-if="valueType === 'Boolean'" class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Value</label
        >
        <select
          v-model="booleanValue"
          class="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option :value="true">true</option>
          <option :value="false">false</option>
        </select>
      </div>

      <div class="flex justify-end space-x-3 pt-1">
        <button
          @click="$emit('close')"
          class="px-5 py-2 text-gray-600 text-sm hover:text-gray-800 transition-colors"
        >
          Cancel
        </button>
        <button
          @click="onConfirm"
          :disabled="!isValid"
          class="px-5 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Insert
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
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}
</style>
