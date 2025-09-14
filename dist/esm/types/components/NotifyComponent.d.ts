export default class NotifyComponent extends HTMLElement {
    actions: {
        close: (e: Event) => void;
    };
    constructor();
    connectedCallback(): void;
    static get observedAttributes(): string[];
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
}
