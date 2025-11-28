import { Component, OnInit } from '@angular/core';
import { MealApiService } from '../../services/meal-api.service';

import { Router } from '@angular/router';
import { Category } from 'src/app/models/category';
import { MealSummary } from 'src/app/models/meal-summary';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {

  // Search
  searchQuery = '';

  searchResultsAll: MealSummary[] = [];
  isSearching = false;
  searchError: string | null = null;

  // Pagination for search
  searchPageSize = 8;
  searchCurrentPage = 1;

  // Categories
  categories: Category[] = [];
  isLoadingCategories = false;
  categoriesError: string | null = null;

  constructor(
    private mealApi: MealApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  // ---- Search ----

  onSearch(): void {
    this.searchError = null;

    if (!this.searchQuery.trim()) {
      this.searchResultsAll = [];
      this.searchCurrentPage = 1;
      return;
    }

    this.isSearching = true;
    this.searchCurrentPage = 1;

    this.mealApi.searchMeals(this.searchQuery.trim()).subscribe({
      next: meals => {
        this.searchResultsAll = meals;
        this.isSearching = false;
      },
      error: err => {
        console.error('Search error', err);
        this.isSearching = false;
        this.searchError = 'Unable to load search results. Please try again.';
      }
    });
  }

  get searchTotalPages(): number {
    return Math.ceil(this.searchResultsAll.length / this.searchPageSize) || 1;
  }

  get searchPages(): number[] {
    return Array.from({ length: this.searchTotalPages }, (_, i) => i + 1);
  }

  get pagedSearchResults(): MealSummary[] {
    const start = (this.searchCurrentPage - 1) * this.searchPageSize;
    return this.searchResultsAll.slice(start, start + this.searchPageSize);
  }

  changeSearchPage(page: number): void {
    if (page < 1 || page > this.searchTotalPages) return;
    this.searchCurrentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---- Categories ----

  loadCategories(): void {
    this.categoriesError = null;
    this.isLoadingCategories = true;

    this.mealApi.getCategories().subscribe({
      next: categories => {
        this.categories = categories;
        this.isLoadingCategories = false;
      },
      error: err => {
        console.error('Categories error', err);
        this.isLoadingCategories = false;
        this.categoriesError = 'Unable to load categories. Please refresh.';
      }
    });
  }

  onCategoryClick(category: Category): void {
    this.router.navigate(['/category', category.name]);
  }
}