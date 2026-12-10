import { Category } from "./category.interface";
import { FormQuestion, Question } from "./question.interface";

export interface Survey {
    id?: string;
    survey_name: string;
    survey_description: string;
    survey_created_at?: string;
    survey_due_date: string;
    category_id: string;

}
export interface SurveyFormInput {
    surveyName: string,
    surveyDescription: string | null,
    surveyEndDate: string | null,
    surveyCategory: Category,
    questions: Array<FormQuestion>,
}

export interface DBSurvey extends Survey {
    categories: Category,
    questions: Array<Question>,
    survey_count_finished: number | null,

}