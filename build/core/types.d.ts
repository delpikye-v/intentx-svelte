import type { LogicActions } from "intentx-runtime";
export type ComputedDef<S> = Record<string, (context: {
    state: Readonly<S>;
}) => any>;
export type InferComputed<C> = {
    [K in keyof C]: C[K] extends (...args: any) => infer R ? R : never;
};
export type LogicStoreReturn<S, C, A extends LogicActions> = {
    state: import("svelte/store").Writable<S>;
    computed: import("svelte/store").Readable<InferComputed<C>>;
    actions: A;
    emit: A extends {
        [k: string]: (...args: any) => any;
    } ? LogicActions : never;
    runtime: any;
};
//# sourceMappingURL=types.d.ts.map