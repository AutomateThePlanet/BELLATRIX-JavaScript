import { BellatrixWebComponent } from '@bellatrix/web/components/decorators';
import { WebComponent } from '@bellatrix/web/components';
import { setNativeValue } from '@bellatrix/web/components/utilities';

@BellatrixWebComponent
export class DateTimeInput extends WebComponent<HTMLInputElement> {
    async getTime(): Promise<Date | null> {
        const dateString = await this.getValue();
        return dateString === '' ? null : new Date(dateString);
    }

    async setTime(dateTime: Date): Promise<void> {
        // A datetime-local input accepts only yyyy-MM-ddTHH:mm.
        await setNativeValue(this, `${String(dateTime.getFullYear()).padStart(4, '0')}-${String(dateTime.getMonth() + 1).padStart(2, '0')}-${String(dateTime.getDate()).padStart(2, '0')}T${String(dateTime.getHours()).padStart(2, '0')}:${String(dateTime.getMinutes()).padStart(2, '0')}`);
    }

    async getMax(): Promise<Date| null> {
        const dateString = await this.getAttribute('max');
        return dateString === '' ? null : new Date(dateString);
    }

    async getMin(): Promise<Date | null> {
        const dateString = await this.getAttribute('min');
        return dateString === '' ? null : new Date(dateString);
    }

    async isAutoComplete(): Promise<boolean> {
        return (await this.getAttribute('autocomplete')).toLowerCase() === 'true';
    }

    async isReadonly(): Promise<boolean> {
        return (await this.getAttribute('readonly')).toLowerCase() === 'true';
    }

    async isDisabled(): Promise<boolean> {
        return (await this.getAttribute('disabled')).toLowerCase() === 'true';
    }

    async isRequired(): Promise<boolean> {
        return (await this.getAttribute('required')).toLowerCase() === 'true';
    }

    async getStep(): Promise<number> {
        return parseFloat(await this.getAttribute('step'));
    }

    async getValue(): Promise<string> {
        return await this.getAttribute('value');
    }
}
