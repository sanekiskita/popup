import OverlayComponent from "../OverlayComponent";

import stylesheet from "./NotifyOverlayComponent.css" with { type: "css"};

export default class NotifyOverlayComponent extends OverlayComponent {
    
    connectedCallback() {
        super.connectedCallback();

        this.shadowRoot!.adoptedStyleSheets = [stylesheet as unknown as CSSStyleSheet];
        this.shadowRoot!.querySelector('.overlay')!.classList.add('notify');
    }

}