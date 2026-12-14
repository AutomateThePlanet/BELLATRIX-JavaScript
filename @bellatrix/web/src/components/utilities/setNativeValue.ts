import type { WebComponent } from '@bellatrix/web/components';

// React, Vue and Angular controlled inputs ignore a changed "value" attribute. Set the value through the
// prototype's native setter (so React's value tracker sees the change) and raise bubbling input and change events.
// The value is passed as a script argument: the script runs in the browser and cannot see local variables.
export async function setNativeValue(component: WebComponent<HTMLInputElement>, value: string): Promise<void> {
    await component.evaluate((el, value) => {
        const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
        if (descriptor && descriptor.set) { descriptor.set.call(el, value); } else { el.value = value; }
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, value);
}
