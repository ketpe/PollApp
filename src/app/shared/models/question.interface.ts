export interface Question {
    id: string;
    question_created_at: string;
    question_text: string;
    question_single: boolean;
    survey_id: string;
}
export interface FormQuestion {
    question: string,
    multiAnswer: boolean,
    answers: Array<string>
}
