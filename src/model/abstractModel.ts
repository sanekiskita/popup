import { AbstractModelOptions } from '../interface/IAbstract';

export default abstract class AbstractModel<T extends AbstractModelOptions> {
    options: T|null = null;
    component: HTMLElement | null = null;

    protected resolve: (value: any) => void = () => {};
    protected reject: (reason?: any) => void = () => {};
    public promise: Promise<any> | null = new Promise<void>((resolve, reject) => {
        this.resolve = resolve;
        this.reject = reject;
    });

    protected abstract _getComponent(content: string | HTMLElement): HTMLElement;

    constructor(content: string | HTMLElement, options: any = {}) {
        this.component = null;
        this.options = this._setOptions(options) as T;

        this._init();

        this._create(content);

        this._append();
    }

    protected _setOptions(options: any = {}): T {
        return {
            ...options,
            container: options?.container || 'body',
            beforeDestroy: options?.beforeDestroy || (() => true),
            isRejectPromise: options?.isRejectPromise || false,
            components: options?.components || {},
        };
    }

    protected _init(): void {
        const component = this.options?.component;

        if (!component) {
            return;
        }

        if (!customElements.get(component.name)) {
            customElements.define(component.name, component.class);
        }
    }

    protected _create(content: string | HTMLElement): void {
        this.component = this._getComponent(content);

        this._initEvents();
    }

    protected _initEvents() {
        this.component!.addEventListener('close', (e: Event) => {
            this._destroy(e);
        });
    }

    private _append() {
        let container = typeof this.options!.container === 'string' 
            ? document.querySelector(`${this.options!.container}`)
            : this.options!.container;

        if (this.options!.container instanceof AbstractModel) {
            container = this.options!.container.component;
        }

        if (container instanceof Element) {
            container.appendChild(this.component as Node);
            return;
        } 

        document.body.appendChild(this.component as Node);
    }

    protected _destroy(e: Event = new Event('close')) {
        if (!this.component) {
            return false;
        }

        if (e.type !== 'confirm' && this.options?.beforeClose && this.options.beforeClose(e) === false) {
            return false;
        }
        
        if (this.options?.beforeDestroy && this.options.beforeDestroy(e) === false) {
            return false;
        }

        if (this.component.parentNode) {
            this.component.parentNode.removeChild(this.component);
        }

        this.options?.afterDestroy && this.options.afterDestroy(e)


        if (e.type === 'confirm') {
            this.resolve(true);
        } else {
            if (this.options!.isRejectPromise) {
                this.reject();
            } else {
                this.resolve(false);
            }
        }

        return true;
    }

    public destroy(): boolean {
        return this._destroy();
    }
}