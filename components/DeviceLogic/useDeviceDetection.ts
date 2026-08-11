"use client";

import { useState, useEffect } from 'react';
import { DeviceProfile, getClosestDeviceProfile } from './DeviceProfiles';

export type DeviceType = 'mobile' | 'tablet' | 'laptop' | 'desktop';

export interface DeviceState {
  isMobile: boolean;
  isTablet: boolean;
  isLaptop: boolean;
  isDesktop: boolean;
  deviceType: DeviceType;
  windowWidth: number;
  windowHeight: number;
  isMounted: boolean;
  currentDevice: DeviceProfile | null;
  isLandscape: boolean;
}

// Cheap breakpoint detection — no profile table needed.
function classify(width: number, height: number): {
  isMobile: boolean;
  isTablet: boolean;
  isLaptop: boolean;
  isDesktop: boolean;
  deviceType: DeviceType;
} {
  const isLandscape = width > height;
  if (width < 640 || (isLandscape && height < 500)) {
    return { isMobile: true, isTablet: false, isLaptop: false, isDesktop: false, deviceType: 'mobile' };
  }
  if (width < 1024) {
    return { isMobile: false, isTablet: true, isLaptop: false, isDesktop: false, deviceType: 'tablet' };
  }
  if (width < 1440) {
    return { isMobile: false, isTablet: false, isLaptop: true, isDesktop: false, deviceType: 'laptop' };
  }
  return { isMobile: false, isTablet: false, isLaptop: false, isDesktop: true, deviceType: 'desktop' };
}

export function useDeviceDetection(): DeviceState {
  const [state, setState] = useState<DeviceState>({
    isMobile: false,
    isTablet: false,
    isLaptop: false,
    isDesktop: false,
    deviceType: 'desktop',
    windowWidth: 0,
    windowHeight: 0,
    isMounted: false,
    currentDevice: null,
    isLandscape: false,
  });

  useEffect(() => {
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const snapshot = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isLandscape = width > height;
      const cats = classify(width, height);

      setState({
        ...cats,
        windowWidth: width,
        windowHeight: height,
        isMounted: true,
        currentDevice: null,        // resolved lazily below
        isLandscape,
      });

      // Resolve exact device profile in a debounced, non-blocking way
      // so it never blocks the resize path.
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const profile = getClosestDeviceProfile(width, height);
        setState((prev) => ({ ...prev, currentDevice: profile }));
      }, 300);
    };

    // Initial read
    snapshot();

    // Use a debounced resize listener — avoid re-classifying on every pixel
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(snapshot, 150);
    };

    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      if (resizeTimer) clearTimeout(resizeTimer);
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, []);

  return state;
}
