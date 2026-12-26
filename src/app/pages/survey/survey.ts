import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Surveys } from '../../shared/services/surveys_service';
import { Button } from '../../shared/components/button/button';
import { HomeHeader } from '../../layout/components/home-header/home-header';

@Component({
  imports: [Button, HomeHeader],
  selector: 'app-survey',
  styleUrl: './survey.scss',
  templateUrl: './survey.html',
})
export class Survey {
  private route = inject(ActivatedRoute);
  surveyID = signal(this.route.snapshot.paramMap.get('survey'))
  surveys = inject(Surveys)

  currentSurvey = computed(() => {
    this.surveyID();
    const result = this.surveys.surveys().find((survey) => this.surveyID() === survey.id)
    return result
  })

  ngOnInit() {
    this.surveys.loadSurveys()
  }
}
