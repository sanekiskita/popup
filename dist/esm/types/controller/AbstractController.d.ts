import { AbstractControllerOptions, AbstractModelOptions, AbstractModelOptionsUser } from "../interface/IAbstract";
import type AbstractModel from "../model/abstractModel";
declare abstract class AbstractController<options extends AbstractControllerOptions, ModelOptions extends AbstractModelOptions, OverlayOptions extends AbstractModelOptions, ModalClass extends typeof AbstractModel<ModelOptions>, OverlayClass extends typeof AbstractModel<OverlayOptions>> {
    options: options;
    elementsList: AbstractModel<ModelOptions>[];
    abstract Overlay: OverlayClass;
    constructor(options?: options);
    protected _create(content: string | HTMLElement, options: ModelOptions | undefined, ModalClass: ModalClass): AbstractModel<ModelOptions>;
    protected _createOverlay(options: AbstractModelOptionsUser | undefined, OverlayClass: OverlayClass): AbstractModel<OverlayOptions>;
    protected abstract _getOverlay(options: options, OverlayClass: OverlayClass): AbstractModel<OverlayOptions>;
    create(content: string | HTMLElement, options: options, ModalClass: AbstractModel<AbstractModelOptions>): AbstractModel<ModelOptions>;
    close(element: AbstractModel<ModelOptions>): boolean;
    closeAll(): void;
    protected _elementFilter(element: AbstractModel<ModelOptions>): void;
}
export default AbstractController;
