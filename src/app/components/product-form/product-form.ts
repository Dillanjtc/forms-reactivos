import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { debounceTime } from 'rxjs';

import {UserService} from  '../../services/user.service';
import {MyValidations} from  '../../utils/my-validations';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent implements OnInit {

  form!: FormGroup;

  constructor(private fb: FormBuilder,
              private userService: UserService

  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/^[a-zA-Z ]+$/)]],
      age: [null, [Validators.required, MyValidations.ageWithParam(21)]],
      price: [null, [Validators.required, Validators.max(3000)]],
      terms: [false, [Validators.requiredTrue]],
      date: ['', Validators.required],
      email: ['', [Validators.required, MyValidations.validateEmail(this.userService)]],
      text: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(80)]],
      category: ['', Validators.required],
      gender: ['', Validators.required],
    });

    // opcional: escuchar cambios completos
    this.form.valueChanges.pipe(debounceTime(200)).subscribe(v => {
      // consola para debug, borra si quieres
      console.log('Form changes', v);
    });

    // escuchar sólo text con debounce (opcional)
    this.textField.valueChanges.pipe(debounceTime(300)).subscribe(v => {
      console.log('text:', v);
    });
  }

  // ---------- GETTERS para usar en el HTML ----------
  get nameField() { return this.form.get('name')!; }
  get ageField() { return this.form.get('age')!; }
  get priceField() { return this.form.get('price')!; }
  get termsField() { return this.form.get('terms')!; }
  get dateField() { return this.form.get('date')!; }
  get emailField() { return this.form.get('email')!; }
  get textField() { return this.form.get('text')!; }
  get categoryField() { return this.form.get('category')!; }
  get genderField() { return this.form.get('gender')!; }

  // Helpers para clases/estado en template
  get emailFieldIsInvalid() { return this.emailField.invalid && this.emailField.touched; }
  get emailFieldIsValid() { return this.emailField.valid && this.emailField.touched; }

  get textFieldIsInvalid() { return this.textField.invalid && this.textField.touched; }
  get textFieldIsValid() { return this.textField.valid && this.textField.touched; }

  get ageInvalid() { return this.ageField.invalid && this.ageField.dirty; }
  get priceInvalid() { return this.priceField.invalid && this.priceField.dirty; }

  // ---------- acciones ----------
  save(event: Event) {
    event.preventDefault();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('Formulario válido:', this.form.value);
    // aquí enviarías a backend o lo que necesites
  }

  reset() {
    // restablece a valores por defecto
    this.form.reset({
      name: '',
      age: null,
      price: null,
      terms: false,
      date: '',
      email: '',
      text: '',
      category: '',
      gender: ''
    });
  }

  doSomething() {
    console.log('Botón extra clickeado');
  }
}
