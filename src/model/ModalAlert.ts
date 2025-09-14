import Modal from './Modal';

import AlertComponent from '../components/modal/AlertComponent';

import { ModalOptions } from '../interface/iModal';


class ModalAlert extends Modal {
    protected _setOptions(options: any = {}): ModalOptions {
        options = super._setOptions(options);

        return {
            ...options,
            component: {
                name: 'alert-component',
                class: AlertComponent,
            },
        };
    }
}

export default ModalAlert;