import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home-header',
  styleUrl: './home-header.scss',
  templateUrl: './home-header.html',
})
export class HomeHeader {

  surveyPage = input<boolean>(false);

  imgPath = computed(() => {
    let currentPath = "";
    this.surveyPage() === true ? currentPath = "/icons/Logo-purpel.svg" : currentPath = "/icons/Logo-yellow.svg"
    return currentPath
  })


}
