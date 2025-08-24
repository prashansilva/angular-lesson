import { Component } from '@angular/core';
import {JsonPipe, NgForOf, NgIf} from "@angular/common";
import {AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {AppErrorMessageComponent} from '../app-error-message/app-error-message.component';

@Component({
  selector: 'app-reactive-form-example-3',
  imports: [
    JsonPipe,
    NgForOf,
    NgIf,
    ReactiveFormsModule,
    AppErrorMessageComponent
  ],
  templateUrl: './reactive-form-example-3.component.html',
  styleUrl: './reactive-form-example-3.component.scss'
})
export class ReactiveFormExample3Component {
  profileForm: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, Validators.minLength(2)]],
      address: this.fb.group({
        street: [''],
        city: [''],
        country: ['']
      }),
      skills: this.fb.array([this.createSkill()])
    });
  }

  // Create a single skill FormGroup
  createSkill(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      experience: [0, [Validators.required, Validators.min(0)]],
      rating: [1, [Validators.required, this.ratingValidator]]
    });
  }

  // Custom validator for rating (1-5)
  ratingValidator(control: AbstractControl) {
    const value = control.value;
    if (value < 1 || value > 5) {
      return { invalidRating: true };
    }
    return null;
  }

  get skills(): FormArray {
    return this.profileForm.get('skills') as FormArray;
  }

  addSkill() {
    this.skills.push(this.createSkill());
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  onSubmit() {
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
    } else {
      this.profileForm.markAllAsTouched();
    }
  }
}
