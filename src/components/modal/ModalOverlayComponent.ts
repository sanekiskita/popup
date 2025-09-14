import OverlayComponent from "../OverlayComponent";

import stylesheet from "./ModalOverlayComponent.css" with { type: "css"};

export default class ModalOverlayComponent extends OverlayComponent {

    actions = {
        close: (e: Event) => {
            if (e.target !== this.shadowRoot!.querySelector('.overlay')) {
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
        destroy: (e: Event) => {
            this.handleEscapeDestroy();
            this.dispatchEvent(new CustomEvent('destroy', {
                detail: {
                    event: e,
                    self: this,
                }
            }));
        },
    }

    keyEscape: boolean = false;

    escapeHandler: ((e: KeyboardEvent) => void) | null = null;

    constructor() {
        super();
    }
    
    connectedCallback() {
        super.connectedCallback();

        this.shadowRoot!.adoptedStyleSheets = [stylesheet as unknown as CSSStyleSheet];

        const overlay = this.shadowRoot!.querySelector('.overlay');
        overlay?.classList.add('modal');
        overlay?.addEventListener('click', this.actions.close);
    }

    static get observedAttributes() {
        return ['close-on-escape', 'style-text'];
    }

    attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        if (name === 'close-on-escape') {
          this.keyEscape = newValue !== 'false' && newValue !== '';
          if (this.keyEscape) {
            this.handleEscapeCreate();
          } else {
            this.handleEscapeDestroy();
          }
        }

        // if (name === 'style-text') {
        //     this.shadowRoot!.querySelector('.overlay')!.setAttribute('style', newValue);
        // }
    }

    handleEscape(e: KeyboardEvent) {
        if (e.key === 'Escape') {
            this.shadowRoot!.querySelector('.overlay')?.dispatchEvent(new Event('click'));
        }
    }

    handleEscapeCreate() {
        this.escapeHandler = this.handleEscape.bind(this);
        document.addEventListener('keydown', this.escapeHandler, {once: true});    
    }

    handleEscapeDestroy() {
        if (this.escapeHandler) {
            document.removeEventListener('keydown', this.escapeHandler);
        }
    }
}