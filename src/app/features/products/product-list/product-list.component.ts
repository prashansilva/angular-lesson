import {Component, OnDestroy, OnInit} from '@angular/core';
import {ApiService} from '../../../core/api.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {NgForOf, NgIf} from '@angular/common';
import {Category} from '../../../model/category.model';
import {CategoryListComponent} from '../../../components/category-list/category-list.component';
import {CartService} from '../../../core/cart.service';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {debounceTime, distinctUntilChanged, Subscription} from 'rxjs';
import {Product} from '../../../model/product.model';

@Component({
  selector: 'app-product-list',
  imports: [
    RouterLink,
    NgForOf,
    CategoryListComponent,
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit , OnDestroy {
  categories: Category[] = [];
  products: any[] = [];
  selectedCategory: string = '' ;
  filteredProducts: Product[] = [];
  searchControl = new FormControl('');
  private searchSubscription!: Subscription;

  constructor(private apiService: ApiService, private route: ActivatedRoute, private router: Router, private cartService: CartService) {}

  ngOnInit(): void {
    this.apiService.getCategories().subscribe(cats => this.categories = cats);

    this.route.queryParams.subscribe(params => {
      const cat = params['category'];
      this.selectedCategory = cat;
      cat ? this.loadByCategory(cat) : this.loadAllProducts();
    });

    // Subscribe to search input with debounce
    this.searchSubscription = this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(searchTerm => {
      this.filterProducts(searchTerm);
    });
  }

  ngOnDestroy() {
    this.searchSubscription.unsubscribe();
  }

  filterProducts(searchTerm: string | null ) {
    if (!searchTerm) {
      this.filteredProducts = [...this.products];
      return;
    }

    const lowerTerm = searchTerm.toLowerCase();
    this.filteredProducts = this.products.filter(product =>
      product.title.toLowerCase().includes(lowerTerm) ||
      product.category.toLowerCase().includes(lowerTerm)
    );
  }


  loadAllProducts(): void {
    this.apiService.getAllProducts().subscribe(data => {
        this.products = data.products;
        this.filteredProducts = this.products;
      }
    );
  }

  loadByCategory(category: string): void {
    this.apiService.getProductsByCategory(category).subscribe(data => {
      this.products = data.products;
      this.filteredProducts = this.products;
    });
  }

  selectCategory(cat: Category): void {
    this.router.navigate([], {
      queryParams: { category: cat.slug },
      queryParamsHandling: 'merge'
    });
  }

  addToCart(product: any, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cartService.addItem(product);
  }
}
