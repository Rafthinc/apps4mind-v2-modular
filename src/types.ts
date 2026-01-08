export interface UserProfile {
  weight: number;
  height: number;
  age: number;
  gender: "male" | "female";
  activityLevel: number;
}

export interface FoodItem {
  id: number;
  name: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Macros {
  p: number;
  c: number;
  f: number;
}
