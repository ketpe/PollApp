import { inject, Service, signal } from '@angular/core';
import { Supabase } from '../../supabase';
import { Category } from '../models/category.interface';
import { SurveyFormInput } from '../models/survey.interface';

@Service()
export class Surveys {
    private dbService = inject(Supabase);
    categories = signal<Category[]>([]);

    async loadCategories() {
        let dbCategories = await this.dbService.loadCategories()
        if (!dbCategories) return
        this.categories.set(dbCategories);
        console.log(this.categories());

    }

    createSurvey(formInput: SurveyFormInput) {
        if (formInput.surveyEndDate != null) {
            formInput.surveyEndDate = this.convertDate(formInput.surveyEndDate)
        }
        this.addSurvey(formInput)
    }
    addSurvey(formInput: SurveyFormInput) { }

    convertDate(date: string) {
        const dateString = new Date(date)
        return dateString.toISOString();
    }
}
