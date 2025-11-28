import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MealApiService } from '../../services/meal-api.service';
import { MealSummary } from 'src/app/models/meal-summary';


@Component({
  selector: 'app-category-meals',
  templateUrl: './category-meals.component.html'
})
export class CategoryMealsComponent implements OnInit {

  categoryName: string | null = null;

  private mealsAll: MealSummary[] = [];
  mealsError: string | null = null;
  isLoading = false;

  // Pagination
  pageSize = 8;
  currentPage = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private mealApi: MealApiService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const name = params['name'];
      if (name) {
        this.categoryName = name;
        this.currentPage = 1;
        this.loadMealsByCategory(name);
      }
    });
  }

  private loadMealsByCategory(category: string): void {
    this.mealsError = null;
    this.isLoading = true;

    this.mealApi.getMealsByCategory(category).subscribe({
      next: meals => {
        this.mealsAll = meals;
        this.isLoading = false;
      },
      error: err => {
        console.error('Category meals error', err);
        this.isLoading = false;
        this.mealsError = 'Unable to load meals for this category. Please try again.';
      }
    });
  }

  get totalPages(): number {
    return Math.ceil(this.mealsAll.length / this.pageSize) || 1;
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedMeals(): MealSummary[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.mealsAll.slice(start, start + this.pageSize);
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backToHome(): void {
    this.router.navigate(['/']);
  }
}