import type AbstractModel from "../model/abstractModel";
export interface AbstractModelOptions {
    container: HTMLElement | string | AbstractModel<AbstractModelOptions>;
    beforeClose: (e: Event) => boolean;
    beforeDestroy: (e: Event) => boolean;
    afterDestroy: (e: Event) => void;
    isRejectPromise: boolean;
    component: {
        name: string;
        class: typeof HTMLElement;
    };
}
export interface AbstractModelOptionsUser {
    container?: HTMLElement | string | typeof AbstractModel;
    beforeClose?: (e: Event) => boolean;
    beforeDestroy?: (e: Event) => boolean;
    afterDestroy?: (e: Event) => void;
    isRejectPromise?: boolean;
    component?: {
        name: string;
        class: typeof HTMLElement;
    };
}
export interface AbstractControllerOptions extends AbstractModelOptions {
    models?: {
        overlay: typeof AbstractModel<AbstractModelOptions>;
    };
}
