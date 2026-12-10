import { AbstractControl } from "@angular/forms";

export function transformDateInGermanFomat(date: string) {
    const [day, month, year] = date.split(".");
    const inputDate = new Date(Number(year), Number(month) - 1, Number(day));
    inputDate.setHours(0, 0, 0, 0);
    return inputDate;
}