export default class ModalComponent extends HTMLElement {
    actions: {
        close: (e: Event) => void;
        confirm: (e: Event) => void;
        destroy: (e: Event) => void;
    };
    constructor();
    getComponentCss(): string;
    getComponentHtml(): string;
    initEvents(): void;
    connectedCallback(): void;
    static get observedAttributes(): string[];
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
}
