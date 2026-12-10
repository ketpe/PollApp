import { Component, effect, inject, input, output, signal } from '@angular/core';
import { Surveys } from '../../services/surveys_service';
import { Category } from '../../models/category.interface';
import { FormControl } from '@angular/forms';

@Component({
  imports: [],
  selector: 'app-drop-down-menu',
  styleUrl: './drop-down-menu.scss',
  templateUrl: './drop-down-menu.html',
})
export class DropDownMenu {
  surveysService = inject(Surveys);
  isChoosed = input<boolean>(false);
  control = input<FormControl>(new FormControl(''));
  currentStatus = 'normal';
  selectedCategory = signal<Category | "All Surveys">('All Surveys');
  isCategoryShow = signal<boolean>(false);
  isOverview = input<boolean>(true);
  dropdownInteracted = output<void>()


  /**
   * specifies the path based on the status
   * @param status
   * @returns path of the Arrow Icon
   */
  getArrowPathByState(status: string): string {
    if (this.isCategoryShow()) {
      return '/icons/arrow_drop_down-yellow-top.svg';
    } else {
      switch (status) {
        case 'hover':
          return '/icons/arrow_drop_down-yellow.svg';
        case 'active':
          return '/icons/arrow_drop_down-yellow-top.svg';
        default:
          return '/icons/arrow_drop_down.svg';
      }
    }
  }

  toggleDropDown() {
    this.isCategoryShow.update(value => !value);
    this.control().markAllAsTouched();
    this.dropdownInteracted.emit()
  }

  selectCategory(category: Category | "All Surveys") {
    this.selectedCategory.set(category)
    this.isCategoryShow.set(false);
    this.control().markAllAsDirty();
    this.dropdownInteracted.emit()
    this.control().setValue(category)

  }

  get selectedCategoryObj(): Category | null {
    const current = this.selectedCategory();
    return typeof current === 'object' ? current : null;
  }

  touchSyncEffect = effect((onCleanup) => {
    const ctrl = this.control();
    if (!ctrl) return;
    const subscription = ctrl.events.subscribe(() => {
      this.dropdownInteracted.emit()
    });
    onCleanup(() => subscription.unsubscribe());
  });
}

