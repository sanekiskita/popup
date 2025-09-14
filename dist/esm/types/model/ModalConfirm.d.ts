import { ModalOptions } from '../interface/iModal';
import Modal from './Modal';
declare class ModalConfirm extends Modal {
    protected _setOptions(options?: any): ModalOptions;
}
export default ModalConfirm;
