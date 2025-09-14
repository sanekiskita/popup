import { AbstractModalOptions } from '../interface/IAbstractModal';
export default abstract class AbstractModal<T extends AbstractModalOptions> {
    options: T | null;
    protected component?: HTMLElement | null;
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
    destroy(): void;
}
