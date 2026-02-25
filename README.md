## 🔶⚡ intentx-svelte

[![NPM](https://img.shields.io/npm/v/intentx-svelte.svg)](https://www.npmjs.com/package/intentx-svelte) ![Downloads](https://img.shields.io/npm/dt/intentx-svelte.svg)

<a href="https://codesandbox.io/p/devbox/clever-bogdan-ct75fx" target="_blank">LIVE EXAMPLE</a>

---

`intentx-svelte` connects the headless LogicRuntime engine with Svelte's store system.

It is **not a store library.**  

> It is a bridge between deterministic logic and Svelte’s reactive UI.

---

## ✨ Why intentx-runtime?

Use it when your UI starts to feel like business logic.

✅ Complex async workflows  
✅ Intent-based architecture  
✅ Microfrontend communication  
✅ Testable business logic  

Avoid it when:

❌ You only need `$:` reactive statements  
❌ You want reducer-style state 

---

## 🧠 Mental Model

```
UI Event
   ↓
emit(intent)
   ↓
intent handler
   ↓
setState
   ↓
computed re-evaluates
   ↓
Svelte store updates
   ↓
UI re-renders
```

---

## 📦 Installation

```bash
npm install intentx-svelte
```

---

## 🧩 Core API

Define logic in a framework-agnostic way:

```ts
import { createLogic } from "intentx-runtime"

export const counterLogic = createLogic({
  name: "counter",

  state: {
    count: 0
  },

  computed: {
    double: ({ state }) => state.count * 2
  },

  actions: ({ setState }) => ({
    inc() {
      setState(d => {
        d.count++
      })
    }
  })
})
```

---

## 🔌 Svelte Adapter

`useLogic` creates a runtime instance bound to Svelte.

```ts
export { useLogic }
```

---

#### 🚀 Usage

```ts
import { useLogic } from "intentx-svelte"
import { counterLogic } from "./counter.logic"

export const counter = useLogic(counterLogic)
```

```svelte
<script>
  import { counter } from "./counter"
</script>

<button on:click={counter.actions.inc}>
  {$counter.store.count}
</button>

<p>Double: {$counter.store.double}</p>
```

---

## 📦 What `useLogic` Returns

```ts
const counter = useLogic(counterLogic)
```

Returns:

```ts
{
  runtime,   // ⚙ LogicRuntime instance
  store,     // 🗂 merged state + computed (Svelte store)
  state,     // 🪞 alias of store
  actions,   // 🎯 logic actions
  emit       // 📡 emit intent
}
```

---

## 📡 Scoped Bus

Using shared intent bus:

```ts
import { createIntentBus } from "intentx-runtime"

export const bus = createIntentBus()
```

```ts
useLogic(logic, {
  sharedBus: true
})
```

Or custom:

```ts
useLogic(logic, {
  bus
})
```

---

## 🧩 Context API

Provide runtime via Svelte context:

```ts
import { setLogicContext, useLogicContext } from "intentx-svelte"
import { counterLogic } from "./counter.logic"
```

```svelte
<script>
  setLogicContext(counterLogic)
</script>
```

Consume:

```ts
const counter = useLogicContext()
```

---

## 🌍 SSR

- Runtime is created during SSR
- No fake empty store
- Snapshot is deterministic
- Hydration safe

---

## 🔍 Comparison

This is not about “better” — it's about architectural intent.

| intentx-runtime         | Svelte              |
|-------------------------|---------------------|
| Intent-driven logic     | Reactive rendering  |
| Deterministic state     | Store subscription  |
| Computed graph          | Auto invalidation   |
| Effects & async         | Declarative UI      |

UI consumes state. 
Logic lives outside components.

---

## 📜 License

MIT