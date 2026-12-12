// import { computed, Injectable, signal } from '@angular/core';
// import { finalize, Observable } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class LoadingService {
//   private activeLoadings = signal(0);
//   isLoading = computed(() => this.activeLoadings() > 0);

//   withLoading<T>(observable: Observable<T>): Observable<T> {
//     this.activeLoadings.update((v) => v + 1);
//     return observable.pipe(
//       finalize(() => this.activeLoadings.update((v) => v - 1))
//     );
//   }
// }
