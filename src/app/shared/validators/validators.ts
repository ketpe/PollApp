import { AbstractControl, ValidationErrors, } from '@angular/forms';

export function dateValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) {
        return null;
    }
    /* Check for right format*/
    const regex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[12])\.\d{4}$/;
    if (!regex.test(value)) {
        return { invalidDate: '' };
    }
    /* Check for Date in Future*/
    const [day, month, year] = value.split(".");
    const inputDate = new Date(Number(year), Number(month) - 1, Number(day));
    const today = new Date();
    inputDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    if (inputDate.getTime() < today.getTime()) {
        return { DateInPast: '' }
    }
    return null;
}
