import { Category } from "./category.interface";
import { FormQuestion } from "./question.interface";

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
