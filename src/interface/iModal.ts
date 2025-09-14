import Modal from "../model/Modal";
import ModalAlert from "../model/ModalAlert";
import ModalConfirm from "../model/ModalConfirm";
import ModalOverlay from "../model/OverlayModal";
import { AbstractControllerOptions, AbstractModelOptions, AbstractModelOptionsUser } from "./IAbstract";

export interface ModalOptions extends AbstractModelOptions {
    beforeConfirm: (e: Event) => boolean;
}

export interface OverlayModalOptions extends AbstractModelOptions {
    styleText: string;
    closeOnEscape: boolean;
}

export interface OverlayModalOptionsUser extends AbstractModelOptionsUser {
    styleText?: string;
    closeOnEscape?: boolean;
}

export interface ModalControllerOptions extends AbstractControllerOptions  {
    models?: {
        modal: typeof Modal;
        alert: typeof ModalAlert;
        confirm: typeof ModalConfirm;
        overlay: typeof ModalOverlay;
    };
    modal?: ModalOptions;
    alert?: ModalOptions;
    confirm?: ModalOptions;
    overlay?: OverlayModalOptions;
    styleText?: string;
    closeOnEscape?: boolean;
}