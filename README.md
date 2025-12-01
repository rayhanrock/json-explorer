# JSON Explorer

A Vue 3 + Vite application for visualizing and manipulating JSON data in a tree structure.

## Run/Build Instructions

### Prerequisites

- Node.js (v20.19.0 or >=22.12.0)
- npm

### Setup

Install dependencies:

```sh
npm install
```

### Development

Run the development server:

```sh
npm run dev
```

### Production Build

Build the application for production:

```sh
npm run build
```

### Docker

Run the application using Docker Compose:

```sh
docker-compose up --build
```

The application will be available at `http://localhost:5173`.

## Bonus Features

- **Add & Rename**: Add new nodes or rename existing ones at any level, including the root.
- **Undo/Redo**: Full history support for all actions (add, delete, rename, move).
- **Drag-and-Drop**: Re-parent nodes by dragging and dropping them within the tree.
- **Formatted JSON**: Real-time view of the underlying JSON data, formatted for readability.

## Technical Choices

- **Vue 3 + Vite**: Chosen for performance and modern development experience.
- **Tailwind CSS**: Used for rapid and consistent styling.
- **Recursive Components**: `TreeNode.vue` is designed recursively to handle nested JSON structures of arbitrary depth.
- **Composables**: Logic is extracted into composables (`useTreeData`, `useHistory`) to separate concerns and improve testability.
  - `useHistory` implements the Memento pattern for robust Undo/Redo functionality.
- **Single Responsibility Principle**: Components are kept small and focused (e.g., `JsonViewer` handles only display, `TreeNode` handles tree interactions).

## Performance Trade-offs

### `useHistory` Composable

The `useHistory` composable implements the Memento pattern to provide Undo/Redo functionality. It achieves this by storing snapshots of the entire application state.

- **Implementation**: It uses `JSON.parse(JSON.stringify(state))` to create deep copies of the state for every recorded action.
- **Trade-off**: While this approach is simple and effective for small to medium-sized JSON datasets, it can become a performance bottleneck with very large datasets due to the computational cost of serialization and deserialization, as well as increased memory usage.
- **Mitigation**: For significantly larger datasets, a more optimized approach would be recommended.
