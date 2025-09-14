import YadroModalComponent from './YadroModalComponent';

export default class ModalComponent extends YadroModalComponent {

    getComponentHtml(): string {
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
        this.shadowRoot!.querySelector('.button_confirm')?.addEventListener('click', this.actions.confirm);
    }
};