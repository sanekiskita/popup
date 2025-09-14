import { ModalOptions, ModalControllerOptions, OverlayModalOptions } from '../interface/iModal';
import AbstractModel from '../model/abstractModel';
import Modal from '../model/Modal';
import ModalAlert from '../model/ModalAlert';
import ModalConfirm from '../model/ModalConfirm';
import ModalOverlay from '../model/OverlayModal';
import AbstractController from './AbstractController';
declare class ModalController extends AbstractController<ModalControllerOptions, ModalOptions, OverlayModalOptions, typeof Modal, typeof ModalOverlay> {
    componentModal: typeof Modal;
    componentAlert: typeof ModalAlert;
    componentConfirm: typeof ModalConfirm;
    Overlay: typeof ModalOverlay;
    activeElement: AbstractModel<ModalOptions> | null;
    constructor(options?: ModalControllerOptions);
    protected _getOverlay(options: ModalControllerOptions | undefined, OverlayClass: typeof ModalOverlay): AbstractModel<OverlayModalOptions>;
    modal(content: string | HTMLElement, options?: ModalOptions): AbstractModel<ModalOptions>;
    alert(content: string | HTMLElement, options?: ModalOptions): AbstractModel<ModalOptions>;
    confirm(content: string | HTMLElement, options?: ModalOptions): AbstractModel<ModalOptions>;
    create(content: string | HTMLElement, options: ModalControllerOptions, ModalClass: AbstractModel<ModalOptions>): AbstractModel<ModalOptions>;
    close(element: Modal): boolean;
    setActive(element: AbstractModel<ModalOptions>): void;
    protected _searchActive(): void;
}
export default ModalController;
