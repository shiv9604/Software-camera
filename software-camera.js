// Check hardwares compatibility with software camera's.
function canSupportSoftwareCamera(required, hardwareCameras) {
    const { minDistance, maxDistance, minLight, maxLight } = required;
    const distanceStep = 1;
  
    // Collect all light ranges supported.
    for (let d = minDistance; d <= maxDistance; d += distanceStep) {
      const lightRanges = [];
      for (const cam of hardwareCameras) {
        if (d >= cam.minDistance && d <= cam.maxDistance) {
          lightRanges.push([cam.minLight, cam.maxLight]);
        }
      }
  
      // Distance not supported.
      if (lightRanges.length === 0) {
        return false;
      }
  
      // Merge light ranges and check coverage
      lightRanges.sort((a, b) => a[0] - b[0]);
      let coveredUntil = minLight;
      for (const [start, end] of lightRanges) {
        if (start > coveredUntil) {
          return false; 
        }
        coveredUntil = Math.max(coveredUntil, end);
        if (coveredUntil >= maxLight) {
          break;
        }
      }
      if (coveredUntil < maxLight) {
        return false;
      }
    }

    return true;
  }
  

const required = {
minDistance: 1,
maxDistance: 10,
minLight: 100,
maxLight: 500
};

const hardwareCameras = [
{ minDistance: 1, maxDistance: 10, minLight: 100, maxLight: 300 },
{ minDistance: 1, maxDistance: 10, minLight: 300, maxLight: 500 }
];

console.log(canSupportSoftwareCamera(required, hardwareCameras)); 
  