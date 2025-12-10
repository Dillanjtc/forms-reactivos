import { AbstractControl } from '@angular/forms';
import { UserService } from '../services/user.service';
import { map } from 'rxjs/operators';

export class MyValidations {

  // ✔ VALIDACIÓN ASÍNCRONA: EMAIL DISPONIBLE
  static validateEmail(userService: UserService) {
    return (control: AbstractControl) => {
      const value = control.value;

      return userService.checkEmail(value).pipe(
        map(response => {
          console.log("Respuesta del servidor:", response);

          // Si la API devuelve directamente true/false
          if (typeof response === 'boolean') {
            return response ? null : { notAvailable: true };
          }

          // Si devuelve un JSON tipo { isEmailAvailable: true }
          if (response?.isEmailAvailable !== undefined) {
            return response.isEmailAvailable ? null : { notAvailable: true };
          }

          // Si devuelve algo inesperado → forzar error
          return { notAvailable: true };
        })
      );
    };
  }

  // ✔ VALIDACIÓN DE EDAD (YA EXISTENTE)
  static age(control: AbstractControl) {
    const value = control.value;
    if (value < 18) {
      return { isYoung: true };
    }
    return null;
  }

  // ✔ VALIDACIÓN DE EDAD CON PARÁMETRO
  static ageWithParam(max: number) {
    return (control: AbstractControl) => {
      const value = control.value;
      if (value < max) {
        return { isYoung: true };
      }
      return null;
    };
  }
}
