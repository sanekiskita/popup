import OverlayComponent from "../OverlayComponent";
export default class ModalOverlayComponent extends OverlayComponent {
    actions: {
        close: (e: Event) => void;
        destroy: (e: Event) => void;
    };
    keyEscape: boolean;
    escapeHandler: ((e: KeyboardEvent) => void) | null;
    constructor();
    connectedCallback(): void;
    static get observedAttributes(): string[];
    attributeChangedCallback(name: string, oldValue: string, newValue: string): void;
    handleEscape(e: KeyboardEvent): void;
    handleEscapeCreate(): void;
    handleEscapeDestroy(): void;
}
