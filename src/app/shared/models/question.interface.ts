export interface Question {
    id: string;
    question_text: string;
    survey_id: string;
    question_created_at: string;
    multi_answer: boolean;
}
export interface FormQuestion {
    question: string,
    multiAnswer: boolean,
    answers: Array<string>
}
export interface QuestionFromInput {
    question_text: string,
    multi_answer: boolean,
    survey_id: string
}
