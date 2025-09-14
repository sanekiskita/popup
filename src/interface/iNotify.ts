import Notify from '../model/Notify';
import OverlayNotify from '../model/OverlayNotify';

import { AbstractControllerOptions, AbstractModelOptions, AbstractModelOptionsUser } from './IAbstract';

export interface NotifyOptions extends AbstractModelOptions {
    lifeTime: number;
}

export interface OverlayNotifyOptions extends AbstractModelOptions {
 
}

export interface OverlayNotifyOptionsUser extends AbstractModelOptionsUser {
 
}

export interface NotifyControllerOptions extends AbstractControllerOptions {
    models?: {
        component: typeof Notify;
        overlay: typeof OverlayNotify;
    };
    lifeTime?: number;
    overlay?: OverlayNotifyOptions
}

