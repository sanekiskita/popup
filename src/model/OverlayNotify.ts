import AbstractModal from './abstractModel';

import OverlayNotifyComponent from '../components/notify/NotifyOverlayComponent';

import { OverlayNotifyOptions } from '../interface/iNotify';

class OverlayNotify extends AbstractModal<OverlayNotifyOptions> {
    protected _setOptions(options: any = {}): OverlayNotifyOptions {
        return {
            ...options,
            component: {
                name: 'overlay-notify-component',
                class: OverlayNotifyComponent,
            },
        };
    }

    protected _getComponent(content: string | HTMLElement): HTMLElement {

        const notifyContent = document.createElement(this.options!.component.name);

        if (typeof content === 'string') {
            notifyContent.insertAdjacentHTML('beforeend',  content);
        } else {
            notifyContent.appendChild(content);
        }

        return notifyContent;
    }
}

export default OverlayNotify;