export type DeviceCategory = 'Apple iOS' | 'Android' | 'Tablets' | 'Laptops & Desktop' | 'Unknown';

export interface DeviceProfile {
  name: string;
  width: number;
  height: number;
  category: DeviceCategory;
}

export const DEVICE_PROFILES: DeviceProfile[] = [
  // Apple iOS
  { name: 'iPhone 16 Pro Max', width: 440, height: 956, category: 'Apple iOS' },
  { name: 'iPhone 16 Pro', width: 393, height: 852, category: 'Apple iOS' },
  { name: 'iPhone 16 Plus', width: 430, height: 932, category: 'Apple iOS' },
  { name: 'iPhone 16', width: 393, height: 852, category: 'Apple iOS' },
  { name: 'iPhone 15 Pro Max', width: 430, height: 932, category: 'Apple iOS' },
  { name: 'iPhone 15 Pro', width: 393, height: 852, category: 'Apple iOS' },
  { name: 'iPhone 14 Pro Max', width: 430, height: 932, category: 'Apple iOS' },
  { name: 'iPhone 14', width: 390, height: 844, category: 'Apple iOS' },
  { name: 'iPhone 13 Pro Max', width: 428, height: 926, category: 'Apple iOS' },
  { name: 'iPhone 13 Pro', width: 390, height: 844, category: 'Apple iOS' },
  { name: 'iPhone 13', width: 390, height: 844, category: 'Apple iOS' },
  { name: 'iPhone 13 Mini', width: 375, height: 812, category: 'Apple iOS' },
  { name: 'iPhone 12 Pro Max', width: 428, height: 926, category: 'Apple iOS' },
  { name: 'iPhone 12', width: 390, height: 844, category: 'Apple iOS' },
  { name: 'iPhone 11 Pro Max', width: 414, height: 896, category: 'Apple iOS' },
  { name: 'iPhone 11', width: 414, height: 896, category: 'Apple iOS' },
  { name: 'iPhone XR', width: 414, height: 896, category: 'Apple iOS' },
  { name: 'iPhone X', width: 375, height: 812, category: 'Apple iOS' },
  { name: 'iPhone 8 Plus', width: 414, height: 736, category: 'Apple iOS' },
  { name: 'iPhone 8', width: 375, height: 667, category: 'Apple iOS' },
  { name: 'iPhone SE', width: 375, height: 667, category: 'Apple iOS' },
  { name: 'iPhone 5', width: 320, height: 568, category: 'Apple iOS' },

  // Android
  { name: 'Galaxy S24 Ultra', width: 412, height: 915, category: 'Android' },
  { name: 'Galaxy S24', width: 360, height: 780, category: 'Android' },
  { name: 'Google Pixel 8 Pro', width: 448, height: 998, category: 'Android' },
  { name: 'Google Pixel 8', width: 393, height: 876, category: 'Android' },
  { name: 'Google Pixel 7 Pro', width: 412, height: 915, category: 'Android' },
  { name: 'Google Pixel 7', width: 412, height: 915, category: 'Android' },
  { name: 'Google Pixel 6 Pro', width: 412, height: 915, category: 'Android' },
  { name: 'Google Pixel 5', width: 393, height: 851, category: 'Android' },
  { name: 'Galaxy Z Fold 5 (Closed)', width: 344, height: 904, category: 'Android' },
  { name: 'Galaxy Z Flip3', width: 412, height: 1018, category: 'Android' },
  { name: 'Galaxy S22 Ultra', width: 412, height: 915, category: 'Android' },
  { name: 'Galaxy S20', width: 360, height: 800, category: 'Android' },
  { name: 'Galaxy Note20 Ultra', width: 412, height: 915, category: 'Android' },
  { name: 'OnePlus 11', width: 412, height: 915, category: 'Android' },
  { name: 'Nothing Phone (2)', width: 412, height: 912, category: 'Android' },
  { name: 'Xiaomi 12', width: 393, height: 873, category: 'Android' },
  { name: 'Xiaomi Mi 11i', width: 393, height: 873, category: 'Android' },
  { name: 'Huawei P30 Pro', width: 360, height: 780, category: 'Android' },
  { name: 'Huawei Mate 50 Pro', width: 393, height: 852, category: 'Android' },
  { name: 'Sony Xperia 1 IV', width: 412, height: 960, category: 'Android' },
  { name: 'OnePlus Nord 2', width: 360, height: 800, category: 'Android' },

  // Tablets
  { name: 'iPad Pro 12.9"', width: 1024, height: 1366, category: 'Tablets' },
  { name: 'iPad Pro 11"', width: 834, height: 1194, category: 'Tablets' },
  { name: 'iPad Pro 10.5"', width: 834, height: 1112, category: 'Tablets' },
  { name: 'iPad Air 4', width: 820, height: 1180, category: 'Tablets' },
  { name: 'iPad (10th gen)', width: 820, height: 1180, category: 'Tablets' },
  { name: 'iPad Mini 6', width: 744, height: 1133, category: 'Tablets' },
  { name: 'Galaxy Tab S9', width: 800, height: 1280, category: 'Tablets' },
  { name: 'Galaxy Tab S8 Ultra', width: 1184, height: 1894, category: 'Tablets' },
  { name: 'Galaxy Tab S7', width: 800, height: 1280, category: 'Tablets' },
  { name: 'Lenovo Tab P12 Pro', width: 1024, height: 1638, category: 'Tablets' },
  { name: 'Surface Pro 7', width: 912, height: 1368, category: 'Tablets' },
  { name: 'Galaxy Fold (Open)', width: 768, height: 952, category: 'Tablets' },
  { name: 'Surface Duo (Open)', width: 1114, height: 1350, category: 'Tablets' },

  // Laptops & Desktop
  { name: 'MacBook Pro 16"', width: 1728, height: 1117, category: 'Laptops & Desktop' },
  { name: 'MacBook Pro 14"', width: 1512, height: 982, category: 'Laptops & Desktop' },
  { name: 'MacBook Air 13" (M2)', width: 1280, height: 832, category: 'Laptops & Desktop' },
  { name: 'iMac 24"', width: 2240, height: 1260, category: 'Laptops & Desktop' },
  { name: 'iMac 27"', width: 2560, height: 1440, category: 'Laptops & Desktop' },
  { name: 'Dell XPS 13', width: 1280, height: 800, category: 'Laptops & Desktop' },
  { name: 'Dell XPS 15', width: 1920, height: 1200, category: 'Laptops & Desktop' },
  { name: 'Surface Pro 9', width: 1440, height: 960, category: 'Laptops & Desktop' },
  { name: 'Dell Latitude 3420', width: 1920, height: 1080, category: 'Laptops & Desktop' },
  { name: 'Monitor FHD (1080p)', width: 1920, height: 1080, category: 'Laptops & Desktop' },
  { name: 'Monitor 2K (1440p)', width: 2560, height: 1440, category: 'Laptops & Desktop' },
  { name: 'Monitor 4K (2160p)', width: 3840, height: 2160, category: 'Laptops & Desktop' },
];

export function getClosestDeviceProfile(width: number, height: number): DeviceProfile | null {
  if (width === 0 || height === 0) return null;
  
  // Find exact match (portrait or landscape)
  const match = DEVICE_PROFILES.find(
    (d) => (d.width === width && d.height === height) || (d.height === width && d.width === height)
  );
  
  if (match) return match;
  
  // Find closest device based on screen area difference if no exact match
  let closest = DEVICE_PROFILES[0];
  let minDiff = Infinity;
  const area = width * height;
  
  for (const d of DEVICE_PROFILES) {
    const dArea = d.width * d.height;
    const diff = Math.abs(area - dArea);
    if (diff < minDiff) {
      minDiff = diff;
      closest = d;
    }
  }
  
  // If the closest match is reasonably close, return it, otherwise null
  if (minDiff / area < 0.15) {
    return closest;
  }
  
  return null;
}
