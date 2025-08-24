import { Component } from '@angular/core';
import {ApiService} from '../../core/api.service';
import {CategoryListComponent} from '../../components/category-list/category-list.component';
import {Category} from '../../model/category.model';
import {Router} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    CategoryListComponent
  ],
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  categories: Category[] = [];

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.apiService.getCategories().subscribe(cats => this.categories = cats);
  }

  selectCategory(cat: Category): void {
    if (!cat?.slug) return;

    this.router.navigate(['/products'], {
      queryParams: { category: cat.slug }
    });
  }
}
