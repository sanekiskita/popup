import stylesheet from "./NotifyComponent.css" with { type: "css"};

export default class NotifyComponent extends HTMLElement {

    actions = {
        close: (e: Event) => {
            this.dispatchEvent(new CustomEvent('close', {
                detail: {
                    event: e,
                    self: this,
                }
            }));
        },
    }

    constructor() {
        super();
    }

    connectedCallback() {
        this.attachShadow({mode: 'open'});
        this.shadowRoot!.adoptedStyleSheets = [stylesheet as unknown as CSSStyleSheet];
        this.shadowRoot!.innerHTML = `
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

        this.shadowRoot!.addEventListener('click', (e) => {
            this.actions.close(e);
        });
    }

    static get observedAttributes() {
        return ['life-time'];
    }

    attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        switch (name) {
            case 'life-time':
                const lifeTime = parseInt(newValue) || 5;
                setTimeout(() => {
                    this.actions.close(new Event('close'));
                }, lifeTime * 1000);
                break;
        }
    }
};