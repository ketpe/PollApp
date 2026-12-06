export interface Answers {
    id: string;
    answer_created_at: string;
    answer_text: string;
    question_id: string;
    answer_selection_count: number;
}
export interface AnswersFormInput {
    answer_text: string,
    question_id: string
}

