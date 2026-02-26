import { LogicRuntime } from "intentx-runtime";
import type { Scope, LogicFactory, LogicActions, ComputedDef } from "intentx-runtime";
import type { IntentBus } from "./bus";
export type LogicOptions = {
    scope?: Scope | string;
    sharedBus?: boolean;
    bus?: IntentBus;
};
export declare function useLogic<S extends object, C extends ComputedDef<S>, A extends LogicActions>(logic: LogicFactory<S, C, A>, options?: LogicOptions): {
    runtime: LogicRuntime<S, C, A>;
    store: import("svelte/store").Writable<Readonly<S & import("intentx-runtime").InferComputed<C>>>;
    state: import("svelte/store").Writable<Readonly<S & import("intentx-runtime").InferComputed<C>>>;
    actions: A;
    emit: <P = any>(type: string, payload?: P) => Promise<void>;
};
//# sourceMappingURL=useLogic.d.ts.map