import type { LogicFactory, LogicActions } from "intentx-runtime";
import { useLogic } from "./useLogic";
import type { ComputedDef } from "./types";
export declare function setLogicContext<S extends object, C extends ComputedDef<S>, A extends LogicActions>(key: string, logic: LogicFactory<S, C, A>, options?: Parameters<typeof useLogic<S, C, A>>[1]): {
    runtime: import("intentx-runtime").LogicRuntime<S, C, A>;
    store: import("svelte/store").Writable<Readonly<S & import("intentx-runtime/build/core/runtime").InferComputed<C>>>;
    state: import("svelte/store").Writable<Readonly<S & import("intentx-runtime/build/core/runtime").InferComputed<C>>>;
    actions: A;
    emit: <P = any>(type: string, payload?: P) => Promise<void>;
};
export declare function useLogicContext<T>(key: string): T;
//# sourceMappingURL=context.d.ts.map