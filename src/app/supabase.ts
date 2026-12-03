import { Service, signal } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { SurveyFormInput } from './shared/models/survey.interface';

@Service()
export class Supabase {
    private client: SupabaseClient;
    constructor() {
        const supabaseUrl = "https://hfjjdcadtadsskxuqfvd.supabase.co";
        const supabaseKey = "sb_publishable_W9gVNFW5mUFaEd2sZ2-EUg_lH7kbYpa"

        this.client = createClient(supabaseUrl, supabaseKey)
    }

    get supabase() {
        return this.client;
    }

    async loadCategories() {
        let { data: categories, error } = await this.supabase
            .from('categories')
            .select('*')
        if (!categories) return
        return categories
    }
    async insertSurvey(formInput: SurveyFormInput) {
        const { data, error } = await this.supabase
            .from('surveys')
            .insert([
                {
                    survey_name: formInput.surveyName,
                    survey_description: formInput.surveyDescription,
                    survey_due_date: formInput.surveyEndDate,
                    category_id: formInput.surveyCategory.id

                },
            ])
            .select()

    }
}
