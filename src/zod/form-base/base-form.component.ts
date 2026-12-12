import { inject, Injectable, signal } from "@angular/core";
import { SnackbarService } from "../ui/snack-bar.service";
import { FormGroup } from "@angular/forms";
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from "rxjs";

@Injectable()
export abstract class BaseFormComponent<T = any> {
  form: FormGroup = new FormGroup({});
  protected destroy$ = new Subject<void>();

  isSaving = signal(false);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  private snackbar = inject(SnackbarService);

  // Consolidated success handling
  protected showSuccess(message: string): void {
    this.successMessage.set(message);
    this.errorMessage.set(null);
    this.snackbar.show(message, "success");
  }

  warningMessage = signal<string | null>(null);

  showWarning(message: string): void {
    this.warningMessage.set(message);
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  clearMessages(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);
    this.warningMessage.set(null);
  }
  // Improved error handling with null safety
  protected showError(
    error:
      | string
      | Error
      | { error?: { message?: string }; message?: string }
      | null
      | undefined,
    fallbackMsg = "An error occurred",
  ): void {
    if (error === null || error === undefined) {
      this.errorMessage.set(null);
      return;
    }

    let message: string;

    if (typeof error === "string") {
      message = error;
    } else if ("error" in error && typeof error.error?.message === "string") {
      message = error.error.message;
    } else if ("message" in error && typeof error.message === "string") {
      message = error.message;
    } else {
      message = fallbackMsg;
    }

    this.errorMessage.set(message);
    this.successMessage.set(null);
    this.snackbar.show(message, "error");

    if (error instanceof Error || (error && typeof error !== "string")) {
      console.error(error);
    }
  }

  // For info messages only
  protected showInfo(message: string): void {
    this.snackbar.show(message, "info");
  }

  protected resetMessages(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  protected autoPatchForm(
    data: T | null,
    mapFn: (input: T) => Partial<T>,
  ): void {
    if (!this.form || !data) return;
    this.form.patchValue(mapFn(data), { emitEvent: false });
  }

  getFormError(controlName: string): string {
    const control = this.form?.get(controlName);
    if (!control || !control.errors || !control.touched) return "";

    if (control.errors["required"]) return "This field is required";
    if (control.errors["minlength"]) {
      return `Minimum ${control.errors["minlength"].requiredLength} characters required`;
    }
    if (control.errors["maxlength"]) {
      return `Maximum ${control.errors["maxlength"].requiredLength} characters allowed`;
    }
    if (control.errors["pattern"]) return "Invalid format";

    return "Invalid value";
  }

  protected setupFormDebounce(debounceTimeMs = 500): void {
    this.form.valueChanges
      .pipe(
        debounceTime(debounceTimeMs),
        distinctUntilChanged(),
        takeUntil(this.destroy$),
      )
      .subscribe(() => {
        this.errorMessage.set(null);
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
// // For success
// this.showSuccess('Operation completed!');

// // For errors - all these now work:
// this.showError('Simple error message');
// this.showError(new Error('Error object'));
// this.showError(httpErrorResponse);
// this.showError(someError, 'Custom fallback');
