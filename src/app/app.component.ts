import { Component } from '@angular/core';
import { LoaderService } from './services/loader.service';

@Component({
  selector: 'app-root',
  template: `
    <!-- Global loader overlay -->
    <div
      *ngIf="loaderService.loading$ | async"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/20"
    >
      <div class="w-10 h-10 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin"></div>
    </div>

    <app-navbar></app-navbar>
    <main class="max-w-6xl mx-auto px-4 py-4">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {
  constructor(public loaderService: LoaderService) {}
}