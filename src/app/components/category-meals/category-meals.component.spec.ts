import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryMealsComponent } from './category-meals.component';

describe('CategoryMealsComponent', () => {
  let component: CategoryMealsComponent;
  let fixture: ComponentFixture<CategoryMealsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CategoryMealsComponent]
    });
    fixture = TestBed.createComponent(CategoryMealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
