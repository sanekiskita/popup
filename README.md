# Pop-Up

Library for creating popup windows with support for notify, alert, confirm and custom dialogs

## Installation

```bash
npm install git+https://github.com/sanekiskita/popup.git
```

## Usage

```javascript

// Initialize controllers
const modalController = new ModalController();
const notifyController = new NotifyController();

// Create different types of dialogs
const modal = modalController.modal('Hello World!');
const alert = modalController.alert('Important message!');
const confirm = modalController.confirm('Are you sure?');
const notify = notifyController.notify('Notification message');
```

### Promise-based API

```javascript
// Using async/await
const result = await modalController.confirm('Delete this item?').promise;
if (result) {
    console.log('User confirmed');
    // Proceed with deletion
} else {
    console.log('User cancelled');
}


// Using .then()
modalController.alert('Operation completed!').promise
    .then(() => {
        console.log('Alert was shown');
    });
```

## API Reference

### ModalController

#### Methods

- `modal(content, options)` - Create a custom modal dialog
- `alert(content, options)` - Show an alert dialog
- `confirm(content, options)` - Show a confirmation dialog
- `close(element)` - Close a specific modal
- `closeAll()` - Close all open modals

### NotifyController

#### Methods

- `notify(content, options)` - Show a notification

### Options

#### Common Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `container` | `HTMLElement\|string` | `'body'` | Container element for the dialog |
| `beforeClose` | `function` | - | Callback before closing |
| `beforeDestroy` | `function` | - | Callback before destroying |
| `afterDestroy` | `function` | - | Callback after destroying |
| `isRejectPromise` | `boolean` | `false` | Whether to reject promise on close |
| `closeOnEscape` | `boolean` | `true` | Close dialog on ESC key |

#### Modal-specific Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `beforeConfirm` | `function` | - | Callback before confirming |

#### Notify-specific Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `lifeTime` | `number` | - | Display duration in seconds |

## Web Components

Use the library as custom HTML elements for declarative usage.

### Setup

```javascript
    // Register custom elements
    customElements.define('modal-window', ModalComponent);
    customElements.define('overlay-window', ModalOverlayComponent);
```

### Usage

```html
    <!-- Custom modal with HTML content -->
    <overlay-window>
        <modal-window>
            <h3 slot="header">Custom Content</h3>
            <p>This content is inside the tag</p>
            <button onclick="alert('Button works!')">Test Button</button>
        </modal-window>
    </overlay-window>

    <!-- Modal without ESC key closing -->
    <overlay-window close-on-escape="false">
        <modal-window>
            <h3>No ESC Key</h3>
            <p>This modal cannot be closed with ESC</p>
        </modal-window>
    </overlay-window>
```

## Advanced Usage

### Custom Content with Slots

```javascript
const customContent = `
    <h3 slot="header">Delete Confirmation</h3>
    <p slot="body">Are you sure you want to delete this item? This action cannot be undone.</p>
    <div slot="footer">
        <button class="cancel-btn">Cancel</button>
        <button class="confirm-btn">Delete</button>
    </div>
`;

const modal = modalController.modal(customContent, {
    beforeClose: (event) => {
        console.log('Modal is about to close');
        return true; // Allow closing
    },
    beforeDestroy: (event) => {
        console.log('Modal is about to be destroyed');
        return true; // Allow destruction
    }
});
```

### Chaining Dialogs

```javascript
// Show confirm, then alert based on result
modalController.confirm('Delete this item?').promise
    .then(result => {
        if (result) {
            return modalController.alert('Item deleted successfully!');
        } else {
            return modalController.alert('Deletion cancelled.');
        }
    })
    .then(() => {
        console.log('Dialog chain completed');
    });
```

### Custom Styling

```javascript
const modal = modalController.modal('Custom styled modal', {
    styleText: `
        .modal-content {
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
            color: white;
            border-radius: 15px;
        }
    `
});
```

## Architecture

### Key Features

- **Activity Management**: Only the last created modal is active. Previous modals become inactive (non-interactive).
- **Smooth Animations**: Fade and scale animations without flickering
- **Event System**: Comprehensive event handling with custom events
- **Promise Integration**: Full Promise/A+ compliance for async operations

### Closing Methods

- Click on overlay background
- Press ESC key (if enabled)
- Programmatic closing via methods
- Custom close buttons

## Examples

### Complete Example with Error Handling

```javascript
const modalController = new ModalController({
    closeOnEscape: true,
    beforeClose: (event) => {
        console.log('About to close modal');
        return true;
    }
});

const notifyController = new NotifyController({
    lifeTime: 5 // 5 seconds
});

// Example: Delete confirmation with notification
async function deleteItem(itemId) {
    try {
        const confirmed = await modalController.confirm(`
            <h3 slot="header">Delete Item</h3>
            <p slot="body">Are you sure you want to delete this item? This action cannot be undone.</p>
        `).promise;
        
        if (confirmed) {
            // Simulate API call
            await fetch(`/api/items/${itemId}`, { method: 'DELETE' });
            
            notifyController.notify(`
                <h3 slot="header">Success</h3>
                <p slot="body">Item deleted successfully!</p>
            `);
        }
    } catch (error) {
        modalController.alert(`
            <h3 slot="header">Error</h3>
            <p slot="body">Failed to delete item. Please try again.</p>
        `);
    }
}
```

### Multiple Modals Management

```javascript
// Create multiple modals
const modal1 = modalController.modal('First modal');
const modal2 = modalController.modal('Second modal');
const modal3 = modalController.modal('Third modal');

// Only modal3 is active, others are inactive
// Close all modals at once
modalController.closeAll();

// Or close specific modal
modalController.close(modal2);
```

## License

ISC

## Author

sanekiskita 