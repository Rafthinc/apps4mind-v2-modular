import { type UserProfile } from "../types";

export const calculateMetabolism = (profile: UserProfile | null) => {
  if (!profile || !profile.weight || !profile.height || !profile.age) {
    return { bmr: 0, dailyNeed: 0, hourly: 0 };
  }

  const genderBonus = profile.gender === "male" ? 5 : -161;
  const bmr =
    10 * profile.weight + 6.25 * profile.height - 5 * profile.age + genderBonus;
  const dailyNeed = bmr * profile.activityLevel;

  return {
    bmr,
    dailyNeed,
    hourly: dailyNeed / 24,
  };
};

export const getSecondsPassedToday = () => {
  const now = new Date();
  return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
};
