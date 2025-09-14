import { ModalOptions } from '../interface/iModal';

import Modal from './Modal';

import ConfirmComponent from '../components/modal/ConfirmComponent';

class ModalConfirm extends Modal {
    protected _setOptions(options: any = {}): ModalOptions {
        options = super._setOptions(options);

        return {
            ...options,
            component: {
                name: 'confirm-component',
                class: ConfirmComponent,
            },
        };
    }
}

export default ModalConfirm;