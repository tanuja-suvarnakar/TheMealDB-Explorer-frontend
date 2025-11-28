import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MealApiService } from '../../services/meal-api.service';

import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MealDetail } from 'src/app/models/meal-detail';

@Component({
  selector: 'app-meal-detail',
  templateUrl: './meal-detail.component.html'
})
export class MealDetailComponent implements OnInit {

  meal: MealDetail | null = null;
  isLoading = false;
  videoUrl: SafeResourceUrl | null = null;
  errorMessage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private mealApi: MealApiService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.loadMeal(id);
      }
    });
  }

  private loadMeal(id: string): void {
    this.errorMessage = null;
    this.isLoading = true;

    this.mealApi.getMealById(id).subscribe({
      next: meal => {
        this.meal = meal;
        this.isLoading = false;
        this.videoUrl = this.getEmbedUrl(meal.youtubeUrl);
      },
      error: err => {
        console.error('Meal detail error', err);
        this.isLoading = false;
        this.errorMessage = 'Unable to load meal details. Please try again.';
      }
    });
  }

  private getEmbedUrl(url: string): SafeResourceUrl | null {
    if (!url) {
      return null;
    }
    const videoIdMatch = url.match(/v=([^&]+)/);
    const videoId = videoIdMatch ? videoIdMatch[1] : null;
    if (!videoId) {
      return null;
    }
    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }
}