import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CategoryComponent} from '../category/category.component';
import {NgForOf, NgIf} from '@angular/common';
import {Category} from '../../model/category.model';

@Component({
  selector: 'app-category-list',
  imports: [
    CategoryComponent,
    NgForOf,
    NgIf
  ],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss'
})
export class CategoryListComponent {

  @Input() categories: any[] = [];
  @Input() isScrollView: boolean = false;
  @Input() selectedCategory: string = '';
  @Output() categorySelected = new EventEmitter<any>();

  onSelectCategory(category: Category) {
    this.categorySelected.emit(category);
  }
}
