import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { CategoryMealsComponent } from './components/category-meals/category-meals.component';
import { MealDetailComponent } from './components/meal-detail/meal-detail.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'category/:name', component: CategoryMealsComponent }, 
  { path: 'meal/:id', component: MealDetailComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}