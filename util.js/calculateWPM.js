function CalculateWpm(correctChars, timeInSeconds) {
  if (timeInSeconds === 0) {
    return 0;
  }
  const words = correctChars / 5;
  const minutes = timeInSeconds / 60;
  return Math.round(words / minutes);
}
export default CalculateWpm;
