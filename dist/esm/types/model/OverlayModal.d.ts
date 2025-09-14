import AbstractModal from './abstractModel';
import { OverlayModalOptions } from '../interface/iModal';
declare class OverlayModal extends AbstractModal<OverlayModalOptions> {
    childComponent: HTMLElement | null;
    protected _setOptions(options?: any): OverlayModalOptions;
    protected _getComponent(content: string | HTMLElement): HTMLElement;
}
export default OverlayModal;
