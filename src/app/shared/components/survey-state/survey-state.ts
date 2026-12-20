import { Component, computed, input } from '@angular/core';
import { DBSurvey } from '../../models/survey.interface';
import { calculateRemainingDays } from '../../utils/date.util';

@Component({
  imports: [],
  selector: 'app-survey-state',
  styleUrl: './survey-state.scss',
  templateUrl: './survey-state.html',
})
export class SurveyState {

  background = input<'default' | 'inverted'>('default');
  purpose = input<'time remain' | 'state'>('state');
  surveyState = input<'puplished' | 'draft'>('puplished');
  currentSurvey = input<DBSurvey>();


  displayText = computed(() => {
    if (this.purpose() === "time remain") {
      return this.createTextforTimeRemain()
    } else {
      if (this.surveyState() === "draft") {
        return "Draft";
      } else {
        return "Puplished";
      }
    }
  })

  createTextforTimeRemain() {
    const dueDate = this.currentSurvey()?.survey_due_date
    if (!dueDate) return;
    const remainingDays = calculateRemainingDays(dueDate);
    if (!remainingDays) return
    if (remainingDays < 0) {
      return "Ends " + Math.abs(remainingDays) + " Days ago";
    } else {
      return "Ends in " + remainingDays + " Day";
    }
  }
}
