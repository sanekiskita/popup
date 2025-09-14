import { ModalOptions, ModalControllerOptions, OverlayModalOptions } from '../interface/iModal';
import Modal from '../model/Modal';
import ModalAlert from '../model/ModalAlert';
import ModalConfirm from '../model/ModalConfirm';
import ModalOverlay from '../model/OverlayModal';
import AbstractController from './AbstractController';
declare class ModalController extends AbstractController<ModalControllerOptions, ModalOptions, OverlayModalOptions> {
    componentModal: typeof Modal;
    componentAlert: typeof ModalAlert;
    componentConfirm: typeof ModalConfirm;
    Overlay: typeof ModalOverlay;
    constructor(options?: ModalControllerOptions);
    protected _getOverlay(options: ModalOptions | undefined, OverlayClass: any): import("../model/abstractModel").default<OverlayModalOptions>;
    modal(content: string | HTMLElement, options?: ModalOptions): import("../model/abstractModel").default<ModalOptions>;
    alert(content: string | HTMLElement, options?: ModalOptions): import("../model/abstractModel").default<ModalOptions>;
    confirm(content: string | HTMLElement, options?: ModalOptions): import("../model/abstractModel").default<ModalOptions>;
}
export default ModalController;
