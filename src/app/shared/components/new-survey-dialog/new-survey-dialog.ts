import { Component, ViewChild, ElementRef, input, output, effect, afterNextRender, inject, signal, computed } from '@angular/core';
import { SurveyState } from '../survey-state/survey-state';
import { FormBuilder, FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputField } from '../input-field/input-field';
import { DropDownMenu } from '../drop-down-menu/drop-down-menu';
import { dateValidator } from '../../validators/validators';
import { INPUT_LABEL_TEXT } from '../../models/input-label-text';
import { Checkbox } from '../checkbox/checkbox';
import { Button } from '../button/button';
import { log } from 'console';
import { Surveys } from '../../services/surveys';
import { SurveyFormInput } from '../../models/survey.interface';
import { Category } from '../../models/category.interface';

@Component({
  imports: [SurveyState, ReactiveFormsModule, InputField, DropDownMenu, Checkbox, Button],
  selector: 'app-new-survey-dialog',
  styleUrl: './new-survey-dialog.scss',
  templateUrl: './new-survey-dialog.html',
})
export class NewSurveyDialog {

  @ViewChild('newSurveyDialog') dialogRef!: ElementRef<HTMLDialogElement>;
  closeDialog = output<void>();
  labelText = INPUT_LABEL_TEXT;
  private fBuilder = inject(FormBuilder);
  isOpen = signal(false);
  categoryTrigger = signal('');
  surveysService = inject(Surveys);
  validationTrigger = signal(0);

  missedCatgeroy = computed(() => {
    this.categoryTrigger();
    const controlCategory = this.surveyForm.get('surveyCategory');
    if (!controlCategory) return false;

    const isInteracted = controlCategory.touched || controlCategory.dirty;
    return isInteracted && controlCategory.invalid;
  });

  onCategoryInteracted() {
    this.categoryTrigger.update(v => v + 1);
  }

  open() {
    this.isOpen.set(true)
    document.body.classList.add('overflow-hidden')
  }

  close() {
    this.isOpen.set(false);
    this.closeDialog.emit();
    document.body.classList.remove('overflow-hidden')
  }

  onClose() {
    this.close();
  }

  surveyForm = this.fBuilder.group({
    surveyName: ['', [Validators.required, Validators.minLength(4)]],
    surveyDescription: ['',],
    surveyEndDate: ['', dateValidator],
    surveyCategory: new FormControl<Category | null>(null, Validators.required),
    questions: this.fBuilder.array([this.createQuestionGroup()])

  })

  createQuestionGroup() {
    return this.fBuilder.group({
      question: ['', Validators.required],
      multiAnswer: [false],
      answers: this.fBuilder.array([this.createAnswer(), this.createAnswer()])
    })
  }
  addQuestion() {
    const questionArray = this.getQuestionArray()
    const newQuestiongroup = this.createQuestionGroup();
    questionArray.push(newQuestiongroup);
  }

  addAnswer(questionIndex: number) {
    const specificAnswer = this.getAnswerArray(questionIndex)
    if (specificAnswer.length < 6) {
      const newAnswer = this.createAnswer();
      specificAnswer.push(newAnswer);
    }

  }

  createAnswer() {
    return this.fBuilder.control("", [Validators.required])
  }

  get surveysControls() {
    return this.surveyForm.controls
  }

  getQuestionArray() {
    return this.surveyForm.get('questions') as FormArray;
  }

  getQuestionControls() {
    return this.getQuestionArray().controls;
  }

  getAnswerControls(questionIndex: number) {
    return this.getAnswerArray(questionIndex).controls
  }
  getAnswerArray(questionIndex: number) {
    const questionsArray = this.surveyForm.get('questions') as FormArray;
    const specificQuestion = questionsArray.at(questionIndex) as FormGroup;
    return (specificQuestion.get('answers') as FormArray);
  }

  getAlphabeticalLetterForLabel(answerIndex: number) {
    return String.fromCharCode(65 + answerIndex) + '.';

  }

  isQuestionLimitReached() {
    const questionsArrayLenght = this.getQuestionArray().length;
    if (questionsArrayLenght > 5) {
      return true;
    } else {
      return false
    }
  }

  isAnswerLimitReached(questionIndex: number) {
    const answerArrayLenght = this.getAnswerArray(questionIndex).length;
    if (answerArrayLenght > 5) {
      return true
    } else {
      return false
    }
  }

  removeQuestion(questionIndex: number) {
    const questions = this.getQuestionArray();
    if (questions.length > 1 && questionIndex < questions.length) {
      questions.removeAt(questionIndex);
    }
  }

  removeAnswer(questionIndex: number, answerIndex: number) {
    const answers = this.getAnswerArray(questionIndex);
    if (answers.length > 2 && answerIndex < answers.length) {
      answers.removeAt(answerIndex);
    }
  }

  onPublishClick() {
    if (this.surveyForm.invalid) {
      this.surveyForm.markAllAsTouched();
      return;
    }
    this.surveysService.createSurvey(this.surveyForm.value as SurveyFormInput)
    this.surveyForm.reset();
    this.close();

  }
  onHoverOrTouch() {
    console.log('Hover/Touch fired')
    this.surveyForm.markAllAsTouched()
  }
}

