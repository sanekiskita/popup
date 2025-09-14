import { ModalOptions, ModalControllerOptions, OverlayModalOptions, OverlayModalOptionsUser } from '../interface/iModal';
import AbstractModel from '../model/abstractModel';

import Modal from '../model/Modal';
import ModalAlert from '../model/ModalAlert';
import ModalConfirm from '../model/ModalConfirm';

import ModalOverlay from '../model/OverlayModal';

import AbstractController from './AbstractController';

class ModalController extends AbstractController<
    ModalControllerOptions,
    ModalOptions,
    OverlayModalOptions,
    typeof Modal,
    typeof ModalOverlay
> {

    componentModal = Modal;
    componentAlert = ModalAlert;
    componentConfirm = ModalConfirm;
    Overlay = ModalOverlay;

    activeElement: AbstractModel<ModalOptions>|null = null;

    constructor(options = {} as ModalControllerOptions) {
        super(options);

        if (options.models?.modal) this.componentModal = options.models?.modal;
        if (options.models?.alert) this.componentAlert = options.models?.alert;
        if (options.models?.confirm) this.componentConfirm = options.models?.confirm;
        if (options.models?.overlay) this.Overlay = options.models?.overlay;
    }

    protected _getOverlay(options = {} as ModalControllerOptions, OverlayClass: typeof ModalOverlay) {
        const overlayOptions: OverlayModalOptionsUser = {
            closeOnEscape: options.closeOnEscape,
            styleText: options.styleText,
        }
        return this._createOverlay(overlayOptions, OverlayClass);
    }

    modal(content: string | HTMLElement, options = {} as ModalOptions) {
        const compareOptions = {...options, ...this.options};

        return this.create(content, compareOptions, this.componentModal as any);
    }

    alert(content: string | HTMLElement, options = {} as ModalOptions) {
        const compareOptions = {...options, ...this.options};

        return this.create(content, compareOptions, this.componentAlert as any);
    }

    confirm(content: string | HTMLElement, options = {} as ModalOptions) {
        const compareOptions = {...options, ...this.options};

        return this.create(content, compareOptions, this.componentConfirm as any);
    }

    create(content: string | HTMLElement, options: ModalControllerOptions, ModalClass: AbstractModel<ModalOptions>) {
        const element = super.create(content, options, ModalClass);
        this.setActive(element);
        return element;
    }

    close(element: Modal): boolean {
        const result = super.close(element);
        
        this._searchActive();

        return result;
    }

    setActive(element: AbstractModel<ModalOptions>) {
        this.activeElement = element;

        const callbackDestroy = this.activeElement!.options!.afterDestroy;
        this.activeElement!.options!.afterDestroy = (e) => {
            if (this.activeElement) {
                this._elementFilter(this.activeElement);
                this._searchActive();
            }

            if (callbackDestroy instanceof Function) {
                callbackDestroy(e);
            }
        };

        for (const element of this.elementsList) {
            if (element.options!.container instanceof AbstractModel) {
                const overlay = element.options!.container.component!.shadowRoot!.querySelector('.overlay') as HTMLElement;
                if (element === this.activeElement) {
                    overlay.classList.remove('inactive');
                } else {
                    overlay.classList.add('inactive');
                }
            }
        }
    }

    protected _searchActive() {
        if (this.elementsList.length > 0) {
            this.activeElement = this.elementsList[this.elementsList.length - 1];
            this.setActive(this.activeElement);
        } else {
            this.activeElement = null;
        }
    }
}

export default ModalController;