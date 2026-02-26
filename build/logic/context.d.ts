import type { LogicFactory, LogicActions, ComputedDef } from "intentx-runtime";
import type { LogicOptions } from "./useLogic";
export declare function setLogicContext<S extends object, C extends ComputedDef<S>, A extends LogicActions>(key: string, logic: LogicFactory<S, C, A>, options?: LogicOptions): {
    runtime: import("intentx-runtime").LogicRuntime<S, C, A>;
    store: import("svelte/store").Writable<Readonly<S & import("intentx-runtime").InferComputed<C>>>;
    state: import("svelte/store").Writable<Readonly<S & import("intentx-runtime").InferComputed<C>>>;
    actions: A;
    emit: <P = any>(type: string, payload?: P) => Promise<void>;
};
export declare function useLogicContext<T>(key: string): T;
//# sourceMappingURL=context.d.ts.map