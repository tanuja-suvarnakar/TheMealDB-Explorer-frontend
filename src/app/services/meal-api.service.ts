import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Category } from '../models/category';
import { MealDetail } from '../models/meal-detail';
import { MealSummary } from '../models/meal-summary';


@Injectable({
  providedIn: 'root'
})
export class MealApiService {
  private readonly baseUrl = `${environment.apiBaseUrl}/meals`;

  constructor(private http: HttpClient) {}

  searchMeals(query: string): Observable<MealSummary[]> {
    return this.http.get<MealSummary[]>(`${this.baseUrl}/search`, {
      params: { query }
    });
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/categories`);
  }

  getMealsByCategory(category: string): Observable<MealSummary[]> {
    return this.http.get<MealSummary[]>(`${this.baseUrl}/category/${encodeURIComponent(category)}`);
  }

  getMealById(id: string): Observable<MealDetail> {
    return this.http.get<MealDetail>(`${this.baseUrl}/${id}`);
  }

  getRandomMeal(): Observable<MealDetail> {
    return this.http.get<MealDetail>(`${this.baseUrl}/random`);
  }
}