import { ModalOptions } from '../interface/iModal';

import ModalComponent from '../components/modal/ModalComponent';

import AbstractModel from './abstractModel';

class Modal extends AbstractModel<ModalOptions> {

    protected modelComponent: HTMLElement | null = null;

    protected _setOptions(options: any = {}): ModalOptions {
        options = super._setOptions(options);

        if (options!.container instanceof AbstractModel) {
            let useSelf = false;
            const callbackDestroy = options.container.options.afterDestroy;
            options!.container.options.afterDestroy = () => {
                if(callbackDestroy instanceof Function && callbackDestroy() === false) {
                    return false;
                }

                // если модуль сам вызвал destroy у родителя
                if (useSelf) {
                    return true;
                }

                return this.destroy();
            };

            const callbackSelfAfterDestroy = options.afterDestroy;
            options.afterDestroy = () => {
                if(callbackSelfAfterDestroy instanceof Function && callbackSelfAfterDestroy() === false) {
                    return false;
                }

                useSelf = true;

                return options!.container.destroy();
            };
        }

        return {
            ...options,
            component: {
                name: options?.component?.name ?? 'modal-component',
                class: options?.component?.class ?? ModalComponent,
            },
        };
    }

    protected _getComponent(content: string | HTMLElement): HTMLElement {
        const modalContent = document.createElement(this.options!.component.name);

        if (typeof content === 'string') {
            modalContent.insertAdjacentHTML('beforeend',  content)
        } else {
            modalContent.appendChild(content);
        }

        this.modelComponent = modalContent;

        return this.modelComponent;
    }

    protected _initEvents() {
        super._initEvents();
        this.component!.addEventListener('confirm', (e: Event) => {
            if (this.options!.beforeConfirm && this.options!.beforeConfirm(e) === false) {
                return;
            }

            this._destroy(e);
        });
    }
}

export default Modal;