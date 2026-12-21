import { Service, signal } from '@angular/core';
import { createClient, RealtimeChannel, SupabaseClient } from '@supabase/supabase-js'
import { Survey, SurveyFormInput } from './shared/models/survey.interface';
import { FormQuestion, Question, QuestionFromInput } from './shared/models/question.interface';
import { Answers, AnswersFormInput } from './shared/models/answers.interface';

@Service()
export class Supabase {
    private client: SupabaseClient;
    channel: RealtimeChannel | undefined
    tables = ['surveys', 'questions', 'answers']

    constructor() {
        const supabaseUrl = "https://hfjjdcadtadsskxuqfvd.supabase.co";
        const supabaseKey = "sb_publishable_W9gVNFW5mUFaEd2sZ2-EUg_lH7kbYpa"

        this.client = createClient(supabaseUrl, supabaseKey)
    }

    get supabase() {
        return this.client;
    }

    async loadCategoriesfromDB() {
        let { data: categories, error } = await this.supabase
            .from('categories')
            .select('*')
        if (!categories) return
        return categories
    }

    async loadSurveysfromDB() {
        let { data: surveys, error } = await this.supabase
            .from('surveys')
            .select('*, categories(*),questions(*, answers(*))')
            .order('survey_due_date', { ascending: true, nullsFirst: false })
        if (!surveys) return
        console.log(surveys);
        return surveys
    }

    subscribeDB(onUpdate: () => void) {
        this.channel = this.supabase.channel('custom-all-channel')

        for (const table of this.tables) {
            this.channel.on(
                'postgres_changes',
                { event: '*', schema: 'public', table },
                (payload) => {
                    console.log(`Änderung in ${payload.table}:`, payload.eventType, payload)
                    onUpdate();
                }
            )
        }

        this.channel.subscribe()
        return () => {
            if (!this.channel) return
            this.supabase.removeChannel(this.channel)
        }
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
        return data
    }
    async insertQuestions(question: Array<QuestionFromInput>) {
        const { data, error } = await this.supabase
            .from('questions')
            .insert(question)
            .select()
        return data
    }
    async insertAnswers(answer: Array<AnswersFormInput>) {
        const { data, error } = await this.supabase
            .from('answers')
            .insert(answer)
            .select()
        return data
    }
}
