import YadroModalComponent from './YadroModalComponent';

export default class AlertComponent extends YadroModalComponent {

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
};