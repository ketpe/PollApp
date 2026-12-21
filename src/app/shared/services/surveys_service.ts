import { inject, Service, signal } from '@angular/core';
import { Supabase } from '../../supabase';
import { Category } from '../models/category.interface';
import { DBSurvey, Survey, SurveyFormInput } from '../models/survey.interface';
import { Question } from '../models/question.interface';
import { transformDateInGermanFomat } from '../utils/date.util';

@Service()
export class Surveys {
    private dbService = inject(Supabase);
    categories = signal<Category[]>([]);
    surveys = signal<DBSurvey[]>([]);
    firstloadSurveys = false;

    async loadCategories() {
        let dbCategories = await this.dbService.loadCategoriesfromDB()
        if (!dbCategories) return
        this.categories.set(dbCategories);
    }

    async loadSurveys() {
        let dbSurveys = await this.dbService.loadSurveysfromDB()
        if (!dbSurveys) return;
        this.surveys.set(dbSurveys);
        if (!this.firstloadSurveys) {
            this.dbService.subscribeDB(() => {
                this.loadSurveys();
            });
            this.firstloadSurveys = true;
        }
    }

    async createSurvey(formInput: SurveyFormInput) {
        formInput.surveyEndDate = formInput.surveyEndDate ? this.convertDate(formInput.surveyEndDate) : null
        try {
            await this.processingAndSaveSurvey(formInput)

        }
        catch (error) {
            console.error('Something went wrong during processing.:', error)
        }

    }

    private async processingAndSaveSurvey(formInput: SurveyFormInput) {
        const surveyData: Survey[] | null = await this.dbService.insertSurvey(formInput)
        if (!surveyData) return;
        const questions = this.createQuestionsForDB(formInput, surveyData);
        if (!questions) return;
        const questionsData = await this.dbService.insertQuestions(questions);
        if (!questionsData) return;
        const answerArry = this.createAnswerForDB(formInput, questionsData);
        if (!answerArry) return;
        await this.dbService.insertAnswers(answerArry)
    }

    private createQuestionsForDB(formInput: SurveyFormInput, surveyData: Array<Survey>) {
        return formInput.questions.map((question) => {
            return {
                question_text: question.question,
                multi_answer: question.multiAnswer,
                survey_id: surveyData[0].id!
            }
        })

    }
    private createAnswerForDB(formInput: SurveyFormInput, questionsData: Array<Question>) {
        return questionsData.flatMap((question, index) => {
            const currentQuestion = formInput.questions[index].answers
            return currentQuestion.map((answer) => {
                return {
                    answer_text: answer,
                    question_id: question.id
                }
            })
        })
    }

    convertDate(date: string) {
        const dateString = transformDateInGermanFomat(date);
        return dateString.toISOString();
    }


}
