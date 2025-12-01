import { ref, watch, onMounted } from "vue";
import { useHistory } from "./useHistory.js";
import {
  deleteNodeByPath,
  getNodeByPath,
  setNodeByPath,
  isChildOf,
} from "../utils/treeHelper.js";

import { STORAGE_KEY, DEFAULT_DATA } from "../constants.js";

export function useTreeData() {
  const treeData = ref({});

  const {
    record,
    undo: historyUndo,
    redo: historyRedo,
    reset,
    canUndo,
    canRedo,
  } = useHistory(treeData.value);

  const undo = () => {
    const state = historyUndo();
    if (state) {
      treeData.value = state;
    }
  };

  const redo = () => {
    const state = historyRedo();
    if (state) {
      treeData.value = state;
    }
  };

  const setTreeData = (newData) => {
    treeData.value = newData;
    record(treeData.value);
  };

  const insertNode = (path, key, value) => {
    const targetNode = getNodeByPath(treeData.value, path);
    if (typeof targetNode !== "object" || targetNode === null) {
      return { success: false, message: "Cannot insert into non-object." };
    }

    if (targetNode[key] !== undefined) {
      return { success: false, message: "Key already exists." };
    }
    targetNode[key] = value;
    record(treeData.value);
    return { success: true };
  };

  const renameNode = (path, newName) => {
    const parentPath = path.slice(0, -1);
    const oldName = path[path.length - 1];
    const parentNode =
      path.length === 1
        ? treeData.value
        : getNodeByPath(treeData.value, parentPath);

    if (parentNode[newName] !== undefined) {
      return { success: false, message: "Key already exists." };
    }

    const keys = Object.keys(parentNode);
    const newObject = {};
    keys.forEach((key) => {
      if (key === oldName) {
        newObject[newName] = parentNode[oldName];
      } else {
        newObject[key] = parentNode[key];
      }
    });

    if (path.length === 1) {
      treeData.value = newObject;
    } else {
      keys.forEach((k) => delete parentNode[k]);
      Object.assign(parentNode, newObject);
    }

    record(treeData.value);
    return { success: true };
  };

  const moveNode = (sourcePath, targetPath) => {
    if (!sourcePath || !targetPath) {
      return { success: false, message: "Invalid paths" };
    }

    const sourceName = sourcePath[sourcePath.length - 1];

    // Check for self-drop
    if (JSON.stringify(sourcePath) === JSON.stringify(targetPath)) {
      return { success: false, message: "Cannot move node to itself" };
    }

    // Check for parent-drop
    const withoutLastItem = sourcePath.slice(0, -1);
    if (JSON.stringify(withoutLastItem) === JSON.stringify(targetPath)) {
      return { success: false, message: "Cannot move node to its parent" };
    }

    // Check for circular dependency
    if (isChildOf(sourcePath, targetPath)) {
      return {
        success: false,
        message: `Circular error: Cannot move "${sourceName}" into its own descendant.`,
      };
    }

    // Check if target is a object
    const targetNode = getNodeByPath(treeData.value, targetPath);
    if (typeof targetNode !== "object" || targetNode === null) {
      return {
        success: false,
        message: "Can only drop into Objects (folder nodes).",
      };
    }

    // Execute Move
    const dataToMove = getNodeByPath(treeData.value, sourcePath);
    const insertionPath = [...targetPath, sourceName];

    setNodeByPath(treeData.value, insertionPath, dataToMove);
    deleteNodeByPath(treeData.value, sourcePath);

    record(treeData.value);
    return { success: true, newPath: insertionPath };
  };

  const deleteNode = (path) => {
    deleteNodeByPath(treeData.value, path);
    record(treeData.value);
  };

  onMounted(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        treeData.value = JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved tree data", e);
        treeData.value = DEFAULT_DATA;
      }
    } else {
      treeData.value = DEFAULT_DATA;
    }
    reset(treeData.value);
  });

  watch(
    treeData,
    (newVal) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal));
    },
    { deep: true }
  );

  return {
    treeData,
    setTreeData,
    insertNode,
    renameNode,
    moveNode,
    deleteNode,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
