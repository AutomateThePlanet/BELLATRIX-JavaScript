import { BellatrixWebComponent } from '@bellatrix/web/components/decorators';
import { WebComponent } from '@bellatrix/web/components';
import { setNativeValue } from '@bellatrix/web/components/utilities';

@BellatrixWebComponent
export class TimeInput extends WebComponent<HTMLInputElement> {
    async getTime(): Promise<string> {
        return await this.getValue();
    }

    async setTime(hours: number, minutes: number, seconds: number = 0): Promise<void> {
        // A time input accepts only zero-padded HH:mm:ss (9:5:0 is rejected).
        await setNativeValue(this, `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
    }

    async getMax(): Promise<string> {
        return await this.getAttribute('max');
    }

    async getMin(): Promise<string> {
        return await this.getAttribute('min');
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
