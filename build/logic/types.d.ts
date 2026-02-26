import type { InferComputed, LogicActions } from "intentx-runtime";
export type LogicApi<S, C, A extends LogicActions> = {
    state: import("svelte/store").Writable<S>;
    computed: import("svelte/store").Readable<InferComputed<C>>;
    actions: A;
    emit: A extends {
        [k: string]: (...args: any) => any;
    } ? LogicActions : never;
    runtime: any;
};
//# sourceMappingURL=types.d.ts.map