import { AbstractModelOptions } from '../interface/IAbstract';
export default abstract class AbstractModel<T extends AbstractModelOptions> {
    options: T | null;
    component: HTMLElement | null;
    protected resolve: (value: any) => void;
    protected reject: (reason?: any) => void;
    promise: Promise<any> | null;
    protected abstract _getComponent(content: string | HTMLElement): HTMLElement;
    constructor(content: string | HTMLElement, options?: any);
    protected _setOptions(options?: any): T;
    protected _init(): void;
    protected _create(content: string | HTMLElement): void;
    protected _initEvents(): void;
    private _append;
    protected _destroy(e?: Event): boolean;
    destroy(): boolean;
}
