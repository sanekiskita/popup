import { ModalOptions } from '../interface/iModal';
import AbstractModel from './abstractModel';
declare class Modal extends AbstractModel<ModalOptions> {
    protected modelComponent: HTMLElement | null;
    protected _setOptions(options?: any): ModalOptions;
    protected _getComponent(content: string | HTMLElement): HTMLElement;
    protected _initEvents(): void;
}
export default Modal;
