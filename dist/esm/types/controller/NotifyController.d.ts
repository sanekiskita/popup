import Notify from '../model/Notify';
import OverlayNotify from '../model/OverlayNotify';
import { NotifyControllerOptions, NotifyOptions, OverlayNotifyOptions } from '../interface/iNotify';
import AbstractController from './AbstractController';
declare class NotifyController extends AbstractController<NotifyControllerOptions, NotifyOptions, OverlayNotifyOptions, typeof Notify, typeof OverlayNotify> {
    Component: typeof Notify;
    Overlay: typeof OverlayNotify;
    overlayElement?: any;
    constructor(options?: NotifyControllerOptions);
    protected _getOverlay(options: OverlayNotifyOptions | undefined, OverlayClass: typeof OverlayNotify): any;
    notify(content: string | HTMLElement, options?: any): import("../model/abstractModel").default<NotifyOptions>;
}
export default NotifyController;
