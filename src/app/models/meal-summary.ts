export interface MealSummary {
  id: string;
  name: string;
  thumbnailUrl: string;
  category?: string;
  area?: string;
  tags?: string[];
}