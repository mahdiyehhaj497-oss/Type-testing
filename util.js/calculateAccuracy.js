const calculateAccuracy = (correctChars, typedChars) => {
  if (typedChars === 0) {
    return 0;
  }
  return Math.round((correctChars / typedChars) * 100);
};

export default calculateAccuracy;
