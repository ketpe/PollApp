import { AbstractControl } from "@angular/forms";

export function transformDateInGermanFomat(date: string) {
    const [day, month, year] = date.split(".");
    const inputDate = new Date(Number(year), Number(month) - 1, Number(day));
    inputDate.setHours(0, 0, 0, 0);
    return inputDate;
}

export function calculateRemainingDays(endDate: string) {
    const DueDate = new Date(endDate);
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const msPerDay = 1000 * 60 * 60 * 24;
    const differenzMs = DueDate.getTime() - today.getTime();
    return Math.round(differenzMs / msPerDay);

}