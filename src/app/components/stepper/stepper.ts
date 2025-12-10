import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-stepper',
  templateUrl: './stepper.html',
  styleUrls: ['./stepper.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => StepperComponent),
      multi: true
    }
  ]
})
export class StepperComponent implements ControlValueAccessor {

  currentValue = 0;
  isDisabled = false;

  onChange = (value: any) => {};
  onTouch = () => {};

  add() {
    if (!this.isDisabled) {
      this.currentValue++;
      this.onTouch();
      this.onChange(this.currentValue);
    }
  }

  sub() {
    if (!this.isDisabled && this.currentValue > 0) {
      this.currentValue--;
      this.onTouch();
      this.onChange(this.currentValue);
    }
  }

  writeValue(value: any): void {
    if (value !== undefined && value !== null) {
      this.currentValue = value;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }
}
