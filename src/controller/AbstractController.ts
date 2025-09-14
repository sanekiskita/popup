import { AbstractControllerOptions, AbstractModelOptions, AbstractModelOptionsUser } from "../interface/IAbstract";
import type AbstractModel from "../model/abstractModel";

abstract class AbstractController<
    options extends AbstractControllerOptions, 
    ModelOptions extends AbstractModelOptions, 
    OverlayOptions extends AbstractModelOptions,
    ModalClass extends typeof AbstractModel<ModelOptions>,
    OverlayClass extends typeof AbstractModel<OverlayOptions>
> {
    options: options;

    elementsList: AbstractModel<ModelOptions>[];

    abstract Overlay: OverlayClass;
    

    constructor(options: options = {} as options) {
        this.options = options;
        this.elementsList = [];
    }

    protected _create(content: string | HTMLElement, options: ModelOptions = {} as ModelOptions, ModalClass: ModalClass) {
        if (!ModalClass) {
            throw new Error('ModalClass is required');
        }

        return new (ModalClass as unknown as { new(content: string | HTMLElement, options: ModelOptions): AbstractModel<ModelOptions> })(content, options);
    }

    protected _createOverlay(options: AbstractModelOptionsUser = {}, OverlayClass: OverlayClass) {
        if (!OverlayClass) {
            throw new Error('OverlayClass is required');
        }

        return new (OverlayClass as unknown as { new(content: string | HTMLElement, options: OverlayOptions): AbstractModel<OverlayOptions> })('', options as OverlayOptions);
    }

    protected abstract _getOverlay(options: options, OverlayClass: OverlayClass): AbstractModel<OverlayOptions>;

    create(content: string | HTMLElement, options: options, ModalClass: AbstractModel<AbstractModelOptions>) {

        if (!options.container) {
            const overlay = this._getOverlay(options, this.Overlay as any);
            options.container = overlay;
        }

        const optionsModel: AbstractModelOptions = Object.assign({}, options);
        const modal = this._create(content, optionsModel as ModelOptions, ModalClass as unknown as ModalClass);
        this.elementsList.push(modal);
        
        return modal;
    }

    close(element: AbstractModel<ModelOptions>): boolean {
        this._elementFilter(element);
        return element.destroy();
    }

    closeAll() {
        this.elementsList.forEach(element => {
            this.close(element);
        });
    }

    protected _elementFilter(element: AbstractModel<ModelOptions>) {
        this.elementsList = this.elementsList.filter(m => m !== element);
        return;
    }
}

export default AbstractController;