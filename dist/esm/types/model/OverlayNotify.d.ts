import AbstractModal from './abstractModel';
import { OverlayNotifyOptions } from '../interface/iNotify';
declare class OverlayNotify extends AbstractModal<OverlayNotifyOptions> {
    protected _setOptions(options?: any): OverlayNotifyOptions;
    protected _getComponent(content: string | HTMLElement): HTMLElement;
}
export default OverlayNotify;
