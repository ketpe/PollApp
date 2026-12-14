import { Component, computed, inject, signal, ViewChild } from '@angular/core';
import { HomeHeader } from '../../layout/components/home-header/home-header';
import { HighlightCard } from '../../shared/components/highlight-card/highlight-card';
import { FilterButton } from '../../shared/components/filter-button/filter-button';
import { DropDownMenu } from '../../shared/components/drop-down-menu/drop-down-menu';
import { Surveys } from '../../shared/services/surveys_service';
import { NewSurveyDialog } from '../../shared/components/new-survey-dialog/new-survey-dialog';
import { Button } from '../../shared/components/button/button';


@Component({
  imports: [HomeHeader, HighlightCard, FilterButton, DropDownMenu, NewSurveyDialog, Button],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  surveyService = inject(Surveys);
  @ViewChild('surveyDialogComp') surveyDialog!: NewSurveyDialog;

  async ngOnInit() {
    await this.surveyService.loadCategories();
    await this.surveyService.loadSurveys();
  }

  openNewSurveyDialog() {
    this.surveyDialog.open();
  }

  soonEndingSurveys = computed(() => {
    const surveys = this.surveyService.surveys()
    if (!surveys) return [];
    const result = surveys
      .filter((survey) => new Date() < new Date(survey.survey_due_date))
      .sort((a, b) => new Date(a.survey_due_date).getTime() - new Date(b.survey_due_date).getTime());

    return result
  })
}


