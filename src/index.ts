import ModalComponent from './components/modal/ModalComponent';
import AlertComponent from './components/modal/AlertComponent';
import ConfirmComponent from './components/modal/ConfirmComponent';
import OverlayComponent from './components/OverlayComponent';
import NotifyComponent from './components/notify/NotifyComponent';
import OverlayNotifyComponent from './components/notify/NotifyOverlayComponent';

import Modal from './model/Modal';
import ModalAlert from './model/ModalAlert';
import ModalConfirm from './model/ModalConfirm';
import Notify from './model/Notify';
import OverlayNotify from './model/OverlayNotify';

import ModalController from './controller/ModalController';
import NotifyController from './controller/NotifyController';

export {
    // web components
    ModalComponent,
    AlertComponent,
    ConfirmComponent,
    OverlayComponent,

    // web components notify
    NotifyComponent,
    OverlayNotifyComponent,

    // models modal
    Modal,
    ModalAlert,
    ModalConfirm,

    // models notify
    Notify,
    OverlayNotify,

    // controller
    ModalController,
    NotifyController,
};