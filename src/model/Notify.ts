import AbstractModal from './abstractModel';

import NotifyComponent from '../components/notify/NotifyComponent';

import { NotifyOptions } from '../interface/iNotify';

class Notify extends AbstractModal<NotifyOptions> {
    protected _setOptions(options: any = {}): NotifyOptions {
        return {
            ...options,
            lifeTime: options?.lifeTime || 0,
            component: {
                name: 'notify-component',
                class: NotifyComponent,
            },
        };
    }

    protected _getComponent(content: string | HTMLElement): HTMLElement {

        const notifyContent = document.createElement(this.options!.component.name);

        notifyContent.setAttribute('life-time', `${this.options!.lifeTime}`);

        if (typeof content === 'string') {
            notifyContent.insertAdjacentHTML('beforeend',  content);
        } else {
            notifyContent.appendChild(content);
        }

        return notifyContent;
    }
}

export default Notify;