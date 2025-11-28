import { Ingredient } from "./ingredient";


export interface MealDetail {
  id: string;
  name: string;
  category: string;
  area: string;
  instructions: string;
  thumbnailUrl: string;
  tags: string[];
  youtubeUrl: string;
  ingredients: Ingredient[];
}