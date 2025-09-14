export interface AbstractModelOptions {
    container: string;
    beforeDestroy: (e: Event) => boolean;
    isRejectPromise: boolean;
    component: {
        name: string;
        class: typeof HTMLElement;
    };
}
