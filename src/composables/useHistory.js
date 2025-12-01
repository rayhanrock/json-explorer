import { ref, computed } from "vue";

export function useHistory(initialState) {
  const history = ref([JSON.parse(JSON.stringify(initialState))]);
  const currentIndex = ref(0);

  const record = (state) => {
    // If we are not at the end of history, discard future states
    if (currentIndex.value < history.value.length - 1) {
      history.value = history.value.slice(0, currentIndex.value + 1);
    }

    // Push new state
    history.value.push(JSON.parse(JSON.stringify(state)));
    currentIndex.value++;
  };

  const undo = () => {
    if (currentIndex.value > 0) {
      currentIndex.value--;
      return JSON.parse(JSON.stringify(history.value[currentIndex.value]));
    }
    return null;
  };

  const redo = () => {
    if (currentIndex.value < history.value.length - 1) {
      currentIndex.value++;
      return JSON.parse(JSON.stringify(history.value[currentIndex.value]));
    }
    return null;
  };

  const canUndo = computed(() => currentIndex.value > 0);
  const canRedo = computed(() => currentIndex.value < history.value.length - 1);

  const reset = (state) => {
    history.value = [JSON.parse(JSON.stringify(state))];
    currentIndex.value = 0;
  };

  return {
    record,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
  };
}
