import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {Category} from '../../model/category.model';

@Component({
  selector: 'app-category',
  imports: [
    NgIf
  ],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent {

  @Input() category: any = {};
  @Input() isButton: boolean = false;
  @Output() categorySelected = new EventEmitter<any>();
  @Input() selectedCategory: string = '';
  constructor() { }

  selectCategory(cat: Category): void {
    this.categorySelected.emit(cat);
  }
}
