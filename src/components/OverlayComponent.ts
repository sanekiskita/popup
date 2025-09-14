
export default class OverlayComponent extends HTMLElement {

    constructor() {
        super();
    }

    connectedCallback() {
        this.attachShadow({mode: 'open'});
        this.shadowRoot!.innerHTML = `
            <div class="overlay">
                <slot></slot>
            </div>
        `;
    }
}