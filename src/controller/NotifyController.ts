import Notify from '../model/Notify';
import OverlayNotify from '../model/OverlayNotify';

import { NotifyControllerOptions, NotifyOptions, OverlayNotifyOptions, OverlayNotifyOptionsUser } from '../interface/iNotify';

import AbstractController from './AbstractController';

class NotifyController extends AbstractController<
    NotifyControllerOptions,
    NotifyOptions,
    OverlayNotifyOptions,
    typeof Notify,
    typeof OverlayNotify
> {

    Component = Notify;
    Overlay = OverlayNotify;

    overlayElement?: any;

    constructor(options = {} as NotifyControllerOptions) {
        super(options);

        if (options.models?.component) this.Component = options.models?.component;
        if (options.models?.overlay) this.Overlay = options.models?.overlay;
    }

    protected _getOverlay(options = {} as OverlayNotifyOptions, OverlayClass: typeof OverlayNotify) {
        if (this.overlayElement) {
            return this.overlayElement;
        }

        this.overlayElement = super._createOverlay(options as OverlayNotifyOptionsUser, OverlayClass);
        return this.overlayElement;
    }

    notify(content: string | HTMLElement, options: any = {}) {
        const compareOptions = {...options, ...this.options};

        return this.create(content, compareOptions, this.Component as any);
    }
}

export default NotifyController;