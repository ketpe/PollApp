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
      const dueDate = this.currentSurvey()?.survey_due_date
      if (!dueDate) return;
      return "Ends in " + calculateRemainingDays(dueDate) + " Day";
    } else {
      if (this.surveyState() === "draft") {
        return "Draft";
      } else {
        return "Puplished";
      }
    }
  })

}
