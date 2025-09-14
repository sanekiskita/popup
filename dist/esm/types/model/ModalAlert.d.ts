import Modal from './Modal';
import { ModalOptions } from '../interface/iModal';
declare class ModalAlert extends Modal {
    protected _setOptions(options?: any): ModalOptions;
}
export default ModalAlert;
