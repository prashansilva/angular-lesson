import {Component, Input} from '@angular/core';
import {JsonPipe, NgIf} from '@angular/common';
import {AbstractControl} from '@angular/forms';

@Component({
  selector: 'app-app-error-message',
  imports: [
    NgIf,
    JsonPipe
  ],
  templateUrl: './app-error-message.component.html',
  styleUrl: './app-error-message.component.scss'
})
export class AppErrorMessageComponent {
  @Input() control: AbstractControl | null = null;
}
