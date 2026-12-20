# D-Draw architecture

## Initial technology
- React + TypeScript + Vite for a lightweight browser-first application.
- SVG as the initial editable vector scene format.
- CSS responsive layout and pointer events for mouse, pen and touch.
- localStorage for the small initial project index; larger binary/media storage will move to IndexedDB.
- No backend or paid API required for the initial editor.

## Core boundaries
- `model.ts`: document and object data types.
- `storage.ts`: persistence adapter.
- Workspace UI: presentation and input only.
- Future renderer/import/export modules will operate on the document model, not UI components.

## Compatibility
The same application should adapt to narrow touch screens and wide desktop screens. Advanced workflows may use larger-screen layouts, but core creation, editing, saving and export must remain usable on Android.
