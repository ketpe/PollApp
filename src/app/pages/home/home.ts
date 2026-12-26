import { Component, computed, inject, signal, ViewChild } from '@angular/core';
import { HomeHeader } from '../../layout/components/home-header/home-header';
import { HighlightCard } from '../../shared/components/highlight-card/highlight-card';
import { FilterButton } from '../../shared/components/filter-button/filter-button';
import { DropDownMenu } from '../../shared/components/drop-down-menu/drop-down-menu';
import { Surveys } from '../../shared/services/surveys_service';
import { NewSurveyDialog } from '../../shared/components/new-survey-dialog/new-survey-dialog';
import { Button } from '../../shared/components/button/button';
import { Category } from '../../shared/models/category.interface';
import { Survey } from '../../shared/models/survey.interface';
import { RouterLink } from '@angular/router';


@Component({
  imports: [HomeHeader, HighlightCard, FilterButton, DropDownMenu, NewSurveyDialog, Button, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  surveyService = inject(Surveys);
  @ViewChild('surveyDialogComp') surveyDialog!: NewSurveyDialog;
  filterActive = signal<boolean>(true);
  selectedCategory = signal<Category | null | 'All Surveys'>(null);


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

  activeOrPastSurveys = computed(() => {
    const surveys = this.surveyService.surveys()
    const currentCategory = this.selectedCategory();
    if (!surveys) return [];
    if (this.filterActive()) {
      return surveys.filter((survey) =>
        this.isSurveyMatchingFilter(survey, this.filterActive())
      );
    } else {
      return surveys.filter((survey) =>
        this.isSurveyMatchingFilter(survey, this.filterActive())
      );
    }
  })

  private isSurveyMatchingFilter(survey: Survey, filterActive: boolean) {
    const dateInFuture = filterActive
      ? (!survey.survey_due_date || new Date() < new Date(survey.survey_due_date))
      : (survey.survey_due_date ? new Date() > new Date(survey.survey_due_date) : false);
    const cat = this.selectedCategory();
    const categoryfiltered = cat === "All Surveys" || cat === null || survey.category_id === cat?.id;
    return dateInFuture && categoryfiltered;
  }

  toggleFilter(filterIsActive: boolean) {
    if (filterIsActive) return;
    this.filterActive.update((value) => !value);
  }

  onSelectCategory(selected: Category | "All Surveys" | null) {
    this.selectedCategory.set(selected)
  }
}


