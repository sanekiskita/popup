'use strict';

const sheet$3 = new CSSStyleSheet();sheet$3.replaceSync(":host {\n    display: block;\n    background: white;\n    padding: 20px;\n    border-radius: 8px;\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);\n    max-width: 500px;\n    width: 90%;\n    max-height: 80vh;\n    overflow-y: auto;\n    animation: scale 0.3s ease;\n  }\n  \n  .content > *:not(:last-child()) {\n    margin-bottom: 1em;\n  }\n  \n  .content .header {\n    text-align: center;\n  }\n  \n  .content .body {\n    text-align: left;\n  }\n  \n  .content .footer {\n    text-align: right;\n  }\n  \n  .content .footer button {\n    background: #007bff;\n    color: white;\n    border: none;\n    padding: 8px 16px;\n    border-radius: 4px;\n    cursor: pointer;\n    margin-left: 8px;\n    font-size: 14px;\n  }\n  \n  .content .footer button:hover {\n    background: #0056b3;\n  }\n\n  @keyframes scale {\n    0% {\n      transform: scale(0.8);\n    }\n    100% {\n      transform: scale(1);\n    }\n  }\n  ");

let ModalComponent$1 = class ModalComponent extends HTMLElement {
    constructor() {
        super();
        this.actions = {
            close: (e) => {
                this.dispatchEvent(new CustomEvent('close', {
                    detail: {
                        event: e,
                        self: this,
                    }
                }));
                this.actions.destroy(e);
            },
            confirm: (e) => {
                this.dispatchEvent(new CustomEvent('confirm', {
                    detail: {
                        event: e,
                        self: this,
                    }
                }));
                this.actions.destroy(e);
            },
            destroy: (e) => {
                this.dispatchEvent(new CustomEvent('destroy', {
                    detail: {
                        event: e,
                        self: this,
                    }
                }));
            },
        };
    }
    getComponentCss() {
        return '';
        // return `
        //     <link rel="stylesheet" href="../src/components/modal/YadroModalComponent.css">
        // `;
    }
    getComponentHtml() {
        return '';
    }
    initEvents() {
        this.shadowRoot.querySelector('.button_close')?.addEventListener('click', this.actions.close);
    }
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.adoptedStyleSheets = [sheet$3];
        this.shadowRoot.innerHTML = this.getComponentCss() + '\n' + this.getComponentHtml();
        this.initEvents();
    }
    static get observedAttributes() {
        return ['active'];
    }
    attributeChangedCallback(name, oldValue, newValue) {
        switch (name) {
            case 'active':
                this.shadowRoot.querySelector('.modal')?.classList.toggle('__active', newValue === 'true');
                break;
        }
    }
};

class ModalComponent extends ModalComponent$1 {
    getComponentHtml() {
        return `
            <div class="modal">
                <slot name="content">
                    <div class="content">
                        <div class="header">
                            <slot name="header"></slot>
                        </div>
                        <div class="body">
                            <slot></slot>
                        </div>
                        <div class="footer">
                            <slot name="footer">
                                <slot name="footer-dop-buttons">
                                    <button class="button_confirm">Сохранить</button>
                                </slot>
                                <button class="button_close">Закрыть</button>
                            </slot>
                        </div>
                    </div>
                </slot>
            </div>
        `;
    }
    initEvents() {
        super.initEvents();
        this.shadowRoot.querySelector('.button_confirm')?.addEventListener('click', this.actions.confirm);
    }
}

class AlertComponent extends ModalComponent$1 {
    getComponentHtml() {
        return `
            <div class="alert">
                <slot name="content">
                    <div class="content">
                        <div class="header">
                            <slot name="header"><h3>Уведомление</h3></slot>
                        </div>
                        <div class="body">
                            <slot></slot>
                        </div>
                        <div class="footer">
                            <slot name="footer">
                                <button class="button_close">Закрыть</button>
                            </slot>
                        </div>
                    </div>
                </slot>
            </div>
        `;
    }
    initEvents() {
        super.initEvents();
    }
}

class ConfirmComponent extends ModalComponent$1 {
    getComponentHtml() {
        return `
        <div class="confirm">
            <slot name="content">
                <div class="content">
                    <div class="header">
                        <slot name="header">Уведомление</slot>
                    </div>
                    <div class="body">
                        <slot></slot>
                    </div>
                    <div class="footer">
                        <slot name="footer">
                            <button class="button_confirm">Принять</button>
                            <button class="button_close">Закрыть</button>
                        </slot>
                    </div>
                </div>
            </slot>
        </div>
    `;
    }
    initEvents() {
        super.initEvents();
        this.shadowRoot.querySelector('.button_confirm')?.addEventListener('click', this.actions.confirm);
    }
}

class OverlayComponent extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <div class="overlay">
                <slot></slot>
            </div>
        `;
    }
}

const sheet$2 = new CSSStyleSheet();sheet$2.replaceSync(":host {\n    pointer-events: auto;\n    cursor: pointer;\n    min-width: 15em;\n    min-height: 5em;\n    border: 1px solid rgb(0, 0, 0);\n    background-color: rgb(255, 255, 255);\n    border-radius: 0.5em;\n    padding: 0.5em;\n    margin: 0 0.5em 0.5em auto;\n    box-shadow: 0 0 1em 0 rgba(0, 0, 0, 0.5);\n    animation: insert 0.3s ease;\n    color: rgb(0, 0, 0);\n}\n\n.notify {\n    height: 100%;\n}\n\n.content {\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: center;\n    height: 100%;\n}\n\n.header {\n    text-align: center;\n    font-size: 16px;\n    font-weight: bold;\n}\n\n.body {\n    text-align: center;\n    font-size: 14px;\n}\n\n@keyframes insert {\n    0% {\n        opacity: 0;\n        transform: translateX(100%);\n    }\n    100% {\n        opacity: 1;\n        transform: translateX(0);\n    }\n}");

class NotifyComponent extends HTMLElement {
    constructor() {
        super();
        this.actions = {
            close: (e) => {
                this.dispatchEvent(new CustomEvent('close', {
                    detail: {
                        event: e,
                        self: this,
                    }
                }));
            },
        };
    }
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.adoptedStyleSheets = [sheet$2];
        this.shadowRoot.innerHTML = `
            <div class="notify">
                <slot name="content">
                    <div class="content">
                        <div class="header">
                            <slot name="header"></slot>
                        </div>
                        <div class="body">
                            <slot></slot>
                        </div>
                    </div>
                </slot>
            </div>
        `;
        this.shadowRoot.addEventListener('click', (e) => {
            this.actions.close(e);
        });
    }
    static get observedAttributes() {
        return ['life-time'];
    }
    attributeChangedCallback(name, oldValue, newValue) {
        switch (name) {
            case 'life-time':
                const lifeTime = parseInt(newValue) || 5;
                setTimeout(() => {
                    this.actions.close(new Event('close'));
                }, lifeTime * 1000);
                break;
        }
    }
}

const sheet$1 = new CSSStyleSheet();sheet$1.replaceSync(".overlay {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5em;\n  align-items: flex-end;\n  justify-content: flex-end;\n  pointer-events: none;\n  position: fixed;\n  bottom: 0;\n  right: 0;\n  width: 100vw;\n  height: 50vh;\n  overflow-x: hidden;\n  overflow-y: auto;\n}");

class NotifyOverlayComponent extends OverlayComponent {
    connectedCallback() {
        super.connectedCallback();
        this.shadowRoot.adoptedStyleSheets = [sheet$1];
        this.shadowRoot.querySelector('.overlay').classList.add('notify');
    }
}

class AbstractModel {
    constructor(content, options = {}) {
        this.options = null;
        this.component = null;
        this.resolve = () => { };
        this.reject = () => { };
        this.promise = new Promise((resolve, reject) => {
            this.resolve = resolve;
            this.reject = reject;
        });
        this.component = null;
        this.options = this._setOptions(options);
        this._init();
        this._create(content);
        this._append();
    }
    _setOptions(options = {}) {
        return {
            ...options,
            container: options?.container || 'body',
            beforeDestroy: options?.beforeDestroy || (() => true),
            isRejectPromise: options?.isRejectPromise || false,
            components: options?.components || {},
        };
    }
    _init() {
        const component = this.options?.component;
        if (!component) {
            return;
        }
        if (!customElements.get(component.name)) {
            customElements.define(component.name, component.class);
        }
    }
    _create(content) {
        this.component = this._getComponent(content);
        this._initEvents();
    }
    _initEvents() {
        this.component.addEventListener('close', (e) => {
            this._destroy(e);
        });
    }
    _append() {
        let container = typeof this.options.container === 'string'
            ? document.querySelector(`${this.options.container}`)
            : this.options.container;
        if (this.options.container instanceof AbstractModel) {
            container = this.options.container.component;
        }
        if (container instanceof Element) {
            container.appendChild(this.component);
            return;
        }
        document.body.appendChild(this.component);
    }
    _destroy(e = new Event('close')) {
        if (!this.component) {
            return false;
        }
        if (e.type !== 'confirm' && this.options?.beforeClose && this.options.beforeClose(e) === false) {
            return false;
        }
        if (this.options?.beforeDestroy && this.options.beforeDestroy(e) === false) {
            return false;
        }
        if (this.component.parentNode) {
            this.component.parentNode.removeChild(this.component);
        }
        this.options?.afterDestroy && this.options.afterDestroy(e);
        if (e.type === 'confirm') {
            this.resolve(true);
        }
        else {
            if (this.options.isRejectPromise) {
                this.reject();
            }
            else {
                this.resolve(false);
            }
        }
        return true;
    }
    destroy() {
        return this._destroy();
    }
}

class Modal extends AbstractModel {
    constructor() {
        super(...arguments);
        this.modelComponent = null;
    }
    _setOptions(options = {}) {
        options = super._setOptions(options);
        if (options.container instanceof AbstractModel) {
            let useSelf = false;
            const callbackDestroy = options.container.options.afterDestroy;
            options.container.options.afterDestroy = () => {
                if (callbackDestroy instanceof Function && callbackDestroy() === false) {
                    return false;
                }
                // если модуль сам вызвал destroy у родителя
                if (useSelf) {
                    return true;
                }
                return this.destroy();
            };
            const callbackSelfAfterDestroy = options.afterDestroy;
            options.afterDestroy = () => {
                if (callbackSelfAfterDestroy instanceof Function && callbackSelfAfterDestroy() === false) {
                    return false;
                }
                useSelf = true;
                return options.container.destroy();
            };
        }
        return {
            ...options,
            component: {
                name: options?.component?.name ?? 'modal-component',
                class: options?.component?.class ?? ModalComponent,
            },
        };
    }
    _getComponent(content) {
        const modalContent = document.createElement(this.options.component.name);
        if (typeof content === 'string') {
            modalContent.insertAdjacentHTML('beforeend', content);
        }
        else {
            modalContent.appendChild(content);
        }
        this.modelComponent = modalContent;
        return this.modelComponent;
    }
    _initEvents() {
        super._initEvents();
        this.component.addEventListener('confirm', (e) => {
            if (this.options.beforeConfirm && this.options.beforeConfirm(e) === false) {
                return;
            }
            this._destroy(e);
        });
    }
}

class ModalAlert extends Modal {
    _setOptions(options = {}) {
        options = super._setOptions(options);
        return {
            ...options,
            component: {
                name: 'alert-component',
                class: AlertComponent,
            },
        };
    }
}

class ModalConfirm extends Modal {
    _setOptions(options = {}) {
        options = super._setOptions(options);
        return {
            ...options,
            component: {
                name: 'confirm-component',
                class: ConfirmComponent,
            },
        };
    }
}

class Notify extends AbstractModel {
    _setOptions(options = {}) {
        return {
            ...options,
            lifeTime: options?.lifeTime || 0,
            component: {
                name: 'notify-component',
                class: NotifyComponent,
            },
        };
    }
    _getComponent(content) {
        const notifyContent = document.createElement(this.options.component.name);
        notifyContent.setAttribute('life-time', `${this.options.lifeTime}`);
        if (typeof content === 'string') {
            notifyContent.insertAdjacentHTML('beforeend', content);
        }
        else {
            notifyContent.appendChild(content);
        }
        return notifyContent;
    }
}

class OverlayNotify extends AbstractModel {
    _setOptions(options = {}) {
        return {
            ...options,
            component: {
                name: 'overlay-notify-component',
                class: NotifyOverlayComponent,
            },
        };
    }
    _getComponent(content) {
        const notifyContent = document.createElement(this.options.component.name);
        if (typeof content === 'string') {
            notifyContent.insertAdjacentHTML('beforeend', content);
        }
        else {
            notifyContent.appendChild(content);
        }
        return notifyContent;
    }
}

const sheet = new CSSStyleSheet();sheet.replaceSync(".overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n}\n\n.overlay.inactive {\n  background: rgba(0, 0, 0, 0);\n}");

class ModalOverlayComponent extends OverlayComponent {
    constructor() {
        super();
        this.actions = {
            close: (e) => {
                if (e.target !== this.shadowRoot.querySelector('.overlay')) {
                    return;
                }
                e.stopPropagation();
                this.dispatchEvent(new CustomEvent('close', {
                    detail: {
                        event: e,
                        self: this,
                    }
                }));
                this.actions.destroy(e);
            },
            destroy: (e) => {
                this.handleEscapeDestroy();
                this.dispatchEvent(new CustomEvent('destroy', {
                    detail: {
                        event: e,
                        self: this,
                    }
                }));
            },
        };
        this.keyEscape = false;
        this.escapeHandler = null;
    }
    connectedCallback() {
        super.connectedCallback();
        this.shadowRoot.adoptedStyleSheets = [sheet];
        const overlay = this.shadowRoot.querySelector('.overlay');
        overlay?.classList.add('modal');
        overlay?.addEventListener('click', this.actions.close);
    }
    static get observedAttributes() {
        return ['close-on-escape', 'style-text'];
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'close-on-escape') {
            this.keyEscape = newValue !== 'false' && newValue !== '';
            if (this.keyEscape) {
                this.handleEscapeCreate();
            }
            else {
                this.handleEscapeDestroy();
            }
        }
        // if (name === 'style-text') {
        //     this.shadowRoot!.querySelector('.overlay')!.setAttribute('style', newValue);
        // }
    }
    handleEscape(e) {
        if (e.key === 'Escape') {
            this.shadowRoot.querySelector('.overlay')?.dispatchEvent(new Event('click'));
        }
    }
    handleEscapeCreate() {
        this.escapeHandler = this.handleEscape.bind(this);
        document.addEventListener('keydown', this.escapeHandler, { once: true });
    }
    handleEscapeDestroy() {
        if (this.escapeHandler) {
            document.removeEventListener('keydown', this.escapeHandler);
        }
    }
}

class OverlayModal extends AbstractModel {
    constructor() {
        super(...arguments);
        this.childComponent = null;
    }
    _setOptions(options = {}) {
        return {
            ...options,
            styleText: options?.styleText || '',
            closeOnEscape: options?.closeOnEscape ?? true,
            component: {
                name: 'overlay-modal-component',
                class: ModalOverlayComponent,
            },
        };
    }
    _getComponent(content) {
        const overlay = document.createElement(this.options.component.name);
        overlay.setAttribute('style-text', `${this.options.styleText}`);
        overlay.setAttribute('close-on-escape', `${this.options.closeOnEscape}`);
        if (typeof content === 'string') {
            overlay.insertAdjacentHTML('beforeend', content);
        }
        else {
            overlay.appendChild(content);
        }
        return overlay;
    }
}

class AbstractController {
    constructor(options = {}) {
        this.options = options;
        this.elementsList = [];
    }
    _create(content, options = {}, ModalClass) {
        if (!ModalClass) {
            throw new Error('ModalClass is required');
        }
        return new ModalClass(content, options);
    }
    _createOverlay(options = {}, OverlayClass) {
        if (!OverlayClass) {
            throw new Error('OverlayClass is required');
        }
        return new OverlayClass('', options);
    }
    create(content, options, ModalClass) {
        if (!options.container) {
            const overlay = this._getOverlay(options, this.Overlay);
            options.container = overlay;
        }
        const optionsModel = Object.assign({}, options);
        const modal = this._create(content, optionsModel, ModalClass);
        this.elementsList.push(modal);
        return modal;
    }
    close(element) {
        this._elementFilter(element);
        return element.destroy();
    }
    closeAll() {
        this.elementsList.forEach(element => {
            this.close(element);
        });
    }
    _elementFilter(element) {
        this.elementsList = this.elementsList.filter(m => m !== element);
        return;
    }
}

class ModalController extends AbstractController {
    constructor(options = {}) {
        super(options);
        this.componentModal = Modal;
        this.componentAlert = ModalAlert;
        this.componentConfirm = ModalConfirm;
        this.Overlay = OverlayModal;
        this.activeElement = null;
        if (options.models?.modal)
            this.componentModal = options.models?.modal;
        if (options.models?.alert)
            this.componentAlert = options.models?.alert;
        if (options.models?.confirm)
            this.componentConfirm = options.models?.confirm;
        if (options.models?.overlay)
            this.Overlay = options.models?.overlay;
    }
    _getOverlay(options = {}, OverlayClass) {
        const overlayOptions = {
            closeOnEscape: options.closeOnEscape,
            styleText: options.styleText,
        };
        return this._createOverlay(overlayOptions, OverlayClass);
    }
    modal(content, options = {}) {
        const compareOptions = { ...options, ...this.options };
        return this.create(content, compareOptions, this.componentModal);
    }
    alert(content, options = {}) {
        const compareOptions = { ...options, ...this.options };
        return this.create(content, compareOptions, this.componentAlert);
    }
    confirm(content, options = {}) {
        const compareOptions = { ...options, ...this.options };
        return this.create(content, compareOptions, this.componentConfirm);
    }
    create(content, options, ModalClass) {
        const element = super.create(content, options, ModalClass);
        this.setActive(element);
        return element;
    }
    close(element) {
        const result = super.close(element);
        this._searchActive();
        return result;
    }
    setActive(element) {
        this.activeElement = element;
        const callbackDestroy = this.activeElement.options.afterDestroy;
        this.activeElement.options.afterDestroy = (e) => {
            if (this.activeElement) {
                this._elementFilter(this.activeElement);
                this._searchActive();
            }
            if (callbackDestroy instanceof Function) {
                callbackDestroy(e);
            }
        };
        for (const element of this.elementsList) {
            if (element.options.container instanceof AbstractModel) {
                const overlay = element.options.container.component.shadowRoot.querySelector('.overlay');
                if (element === this.activeElement) {
                    overlay.classList.remove('inactive');
                }
                else {
                    overlay.classList.add('inactive');
                }
            }
        }
    }
    _searchActive() {
        if (this.elementsList.length > 0) {
            this.activeElement = this.elementsList[this.elementsList.length - 1];
            this.setActive(this.activeElement);
        }
        else {
            this.activeElement = null;
        }
    }
}

class NotifyController extends AbstractController {
    constructor(options = {}) {
        super(options);
        this.Component = Notify;
        this.Overlay = OverlayNotify;
        if (options.models?.component)
            this.Component = options.models?.component;
        if (options.models?.overlay)
            this.Overlay = options.models?.overlay;
    }
    _getOverlay(options = {}, OverlayClass) {
        if (this.overlayElement) {
            return this.overlayElement;
        }
        this.overlayElement = super._createOverlay(options, OverlayClass);
        return this.overlayElement;
    }
    notify(content, options = {}) {
        const compareOptions = { ...options, ...this.options };
        return this.create(content, compareOptions, this.Component);
    }
}

exports.AlertComponent = AlertComponent;
exports.ConfirmComponent = ConfirmComponent;
exports.Modal = Modal;
exports.ModalAlert = ModalAlert;
exports.ModalComponent = ModalComponent;
exports.ModalConfirm = ModalConfirm;
exports.ModalController = ModalController;
exports.Notify = Notify;
exports.NotifyComponent = NotifyComponent;
exports.NotifyController = NotifyController;
exports.OverlayComponent = OverlayComponent;
exports.OverlayNotify = OverlayNotify;
exports.OverlayNotifyComponent = NotifyOverlayComponent;
//# sourceMappingURL=index.js.map
