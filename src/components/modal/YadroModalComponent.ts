import stylesheet  from "./YadroModalComponent.css" with { type: "css"};

export default class ModalComponent extends HTMLElement {

    actions = {
        close: (e: Event) => {
            this.dispatchEvent(new CustomEvent('close', {
                detail: {
                    event: e,
                    self: this,
                }
            }));
            this.actions.destroy(e);
        },
        confirm: (e: Event) => {
            this.dispatchEvent(new CustomEvent('confirm', {
                detail: {
                    event: e,
                    self: this,
                }
            }));
            this.actions.destroy(e);
        },
        destroy: (e: Event) => {
            this.dispatchEvent(new CustomEvent('destroy', {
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

    getComponentCss(): string {
        return '';
        // return `
        //     <link rel="stylesheet" href="../src/components/modal/YadroModalComponent.css">
        // `;
    }

    getComponentHtml(): string {
        return '';
    }

    initEvents() {
        this.shadowRoot!.querySelector('.button_close')?.addEventListener('click', this.actions.close);
    }

    connectedCallback() {
        this.attachShadow({mode: 'open'});
        this.shadowRoot!.adoptedStyleSheets = [ stylesheet as unknown as CSSStyleSheet ];
        this.shadowRoot!.innerHTML = this.getComponentCss() + '\n' + this.getComponentHtml();

        this.initEvents();
    }

    static get observedAttributes() {
        return ['active'];
    }

    attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        switch (name) {
            case 'active':
                this.shadowRoot!.querySelector('.modal')?.classList.toggle('__active', newValue === 'true');
                break;
            default:
                break;
        }
    }
};