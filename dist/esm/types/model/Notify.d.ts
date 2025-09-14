import AbstractModal from './abstractModel';
import { NotifyOptions } from '../interface/iNotify';
declare class Notify extends AbstractModal<NotifyOptions> {
    protected _setOptions(options?: any): NotifyOptions;
    protected _getComponent(content: string | HTMLElement): HTMLElement;
}
export default Notify;
