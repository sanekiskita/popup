import AbstractModal from './abstractModel';

import OverlayModalComponent from '../components/modal/ModalOverlayComponent';

import { OverlayModalOptions } from '../interface/iModal';
import AbstractModel from './abstractModel';
import { AbstractModelOptions } from '../interface/IAbstract';

class OverlayModal extends AbstractModal<OverlayModalOptions> {
    childComponent: HTMLElement | null = null;

    protected _setOptions(options: any = {}): OverlayModalOptions {
        return {
            ...options,
            styleText: options?.styleText || '',
            closeOnEscape: options?.closeOnEscape ?? true,
            component: {
                name: 'overlay-modal-component',
                class: OverlayModalComponent,
            },
        };
    }

    protected _getComponent(content: string | HTMLElement): HTMLElement {

        const overlay = document.createElement(this.options!.component.name);
        overlay.setAttribute('style-text', `${this.options!.styleText}`);
        overlay.setAttribute('close-on-escape', `${this.options!.closeOnEscape}`);
        if (typeof content === 'string') {
            overlay.insertAdjacentHTML('beforeend',  content);
        } else {
            overlay.appendChild(content);
        }

        return overlay;
    }
}

export default OverlayModal;