import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MealApiService } from '../../services/meal-api.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {

  isLoadingRandom = false;
  errorMessage: string | null = null;

  constructor(private mealApi: MealApiService, private router: Router) {}

  onRandomClick(): void {
    this.errorMessage = null;
    this.isLoadingRandom = true;
    this.mealApi.getRandomMeal().subscribe({
      next: meal => {
        this.isLoadingRandom = false;
        this.router.navigate(['/meal', meal.id]);
      },
      error: err => {
        console.error('Random meal load error', err);
        this.isLoadingRandom = false;
        this.errorMessage = 'Failed to load random meal. Please try again.';
      }
    });
  }
}