import YadroModalComponent from './YadroModalComponent';

export default class ConfirmComponent extends YadroModalComponent {

  getComponentHtml() {
    return `
        <div class="confirm">
            <slot name="content">
                <div class="content">
                    <div class="header">
                        <slot name="header">Уведомление</slot>
                    </div>
                    <div class="body">
                        <slot></slot>
                    </div>
                    <div class="footer">
                        <slot name="footer">
                            <button class="button_confirm">Принять</button>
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