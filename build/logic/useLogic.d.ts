import { LogicRuntime } from "intentx-runtime";
import type { Scope, LogicFactory, LogicActions } from "intentx-runtime";
import { getScopedBus } from "./bus";
import type { ComputedDef } from "./types";
export declare function useLogic<S extends object, C extends ComputedDef<S>, A extends LogicActions>(logic: LogicFactory<S, C, A>, options?: {
    scope?: Scope | string;
    sharedBus?: boolean;
    bus?: ReturnType<typeof getScopedBus>;
}): {
    runtime: LogicRuntime<S, C, A>;
    store: import("svelte/store").Writable<Readonly<S & import("intentx-runtime/build/core/runtime").InferComputed<C>>>;
    state: import("svelte/store").Writable<Readonly<S & import("intentx-runtime/build/core/runtime").InferComputed<C>>>;
    actions: A;
    emit: <P = any>(type: string, payload?: P) => Promise<void>;
};
//# sourceMappingURL=useLogic.d.ts.map