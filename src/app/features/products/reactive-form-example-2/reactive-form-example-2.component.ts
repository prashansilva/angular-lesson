import { Component } from '@angular/core';
import {AbstractControl, FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {JsonPipe, NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-reactive-form-example-2',
  imports: [
    ReactiveFormsModule,
    JsonPipe,
    NgForOf,
    NgIf
  ],
  templateUrl: './reactive-form-example-2.component.html',
  styleUrl: './reactive-form-example-2.component.scss'
})
export class ReactiveFormExample2Component {
  profileForm: FormGroup = new FormGroup({});

  ngOnInit(): void {
    this.profileForm = new FormGroup({
      firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
      lastName: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      address: new FormGroup({
        street: new FormControl('', [Validators.required, Validators.minLength(2)]),
        city: new FormControl(''),
        country: new FormControl('')
      }),
      skills: new FormArray([this.createSkill()])
    });
  }

  // Create skill manually
  createSkill(): FormGroup {
    return new FormGroup({
      name: new FormControl('', Validators.required),
      experience: new FormControl(0, [Validators.required, Validators.min(0)]),
      rating: new FormControl(1, [Validators.required, this.ratingValidator])
    });
  }

  ratingValidator(control: AbstractControl) {
    const value = control.value;
    if (value < 1 || value > 5) return { invalidRating: true };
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
