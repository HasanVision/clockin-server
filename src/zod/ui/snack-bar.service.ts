import { inject, Injectable } from '@angular/core';
import {
  MatSnackBar,
  MatSnackBarHorizontalPosition,
  MatSnackBarVerticalPosition,
} from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SnackbarService {
  private horizontalPosition: MatSnackBarHorizontalPosition = 'right';
  private verticalPosition: MatSnackBarVerticalPosition = 'bottom';

  private snackBar = inject(MatSnackBar);

  show(message: string, type: 'success' | 'error' | 'info', duration = 4000): void {
    const snackBarClass = {
      success: 'success-snack-bar',
      error: 'error-snack-bar',
      info: 'info-snack-bar',
    }[type];

    this.snackBar.open(message, '', {
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
      duration,
      panelClass: [snackBarClass],
    });
  }
}
