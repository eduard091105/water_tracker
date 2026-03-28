export const formatGoal = (goalMl) => {
  if (goalMl >= 1000) {
    const liters = goalMl / 1000;
    return `${liters % 1 === 0 ? liters.toFixed(0) : liters.toFixed(1)} L`;
  }

  return `${goalMl} ml`;
};

export const normalizeGoalToMl = (value, unit) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return null;
  }

  return unit === 'L' ? Math.round(numeric * 1000) : Math.round(numeric);
};