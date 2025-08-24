import { Component } from '@angular/core';
import {Product} from '../../../model/product.model';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgForOf, NgIf} from '@angular/common';

interface Item {
  name: string;
  quantity: number;
}

@Component({
  selector: 'app-product-form',
  imports: [
    ReactiveFormsModule,
    NgIf,
    FormsModule,
    NgForOf
  ],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent {
  productForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    price: new FormControl(0.00, [Validators.required, Validators.min(0)]),
    description: new FormControl(''),
    category: new FormControl('', Validators.required),
  });

  productId?: number;
  isEditMode = false;

  // Use a products array or ideally a ProductService to fetch products
  products: Product[] = [];
  product: Product | undefined;

  user = { name: '', email: '' };

  formData = {
    personal: {
      firstName: '',
      lastName: '',
      email: ''
    },
    address: {
      street: '',
      city: '',
      zip: ''
    },
    items: [
      { name: '', quantity: 1 }
    ] as Item[]
  };

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.isEditMode = true;
        this.productId = +idParam;
        const product = this.products.find(p => p.id === this.productId);
        if (product) {
          this.productForm.patchValue(product);
        } else {
          // If no product found for this id, redirect or show error
          this.router.navigate(['/products']);
        }
      } else {
        this.isEditMode = false;
        this.productForm.reset();
      }
    });
  }

  // onSubmit() {
  //   if (this.productForm.invalid) {
  //     this.productForm.markAllAsTouched();
  //     return;
  //   }
  //
  //   const productData = this.productForm.value as Product;
  //
  // }

  // onSubmit(form: any) {
  //   console.log('Form Value:', form.value);
  // }


  addItem() {
    this.formData.items.push({ name: '', quantity: 1 });
  }

  removeItem(index: number) {
    this.formData.items.splice(index, 1);
  }

  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form submitted:', this.formData);
    } else {
      console.log('Form is invalid');
    }
  }
}
