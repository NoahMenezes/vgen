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
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isLandscape = width > height;

      // Identify specific device based on dimensions
      const exactDevice = getClosestDeviceProfile(width, height);
      
      // Determine device category
      // Base logic falling back to exactDevice category if identified
      let isMobile = false;
      let isTablet = false;
      let isLaptop = false;
      let isDesktop = false;
      let deviceType: DeviceType = 'desktop';

      if (exactDevice) {
        if (exactDevice.category === 'Apple iOS' || exactDevice.category === 'Android') {
          isMobile = true;
          deviceType = 'mobile';
        } else if (exactDevice.category === 'Tablets') {
          isTablet = true;
          deviceType = 'tablet';
        } else {
          if (width >= 1440) {
            isDesktop = true;
            deviceType = 'desktop';
          } else {
            isLaptop = true;
            deviceType = 'laptop';
          }
        }
      } else {
        // Fallback robust breakpoints matching standard dimensions
        if (width < 640 || (isLandscape && height < 500)) {
           isMobile = true;
           deviceType = 'mobile';
        } else if (width < 1024) {
           isTablet = true;
           deviceType = 'tablet';
        } else if (width < 1440) {
           isLaptop = true;
           deviceType = 'laptop';
        } else {
           isDesktop = true;
           deviceType = 'desktop';
        }
      }

      setState({
        isMobile,
        isTablet,
        isLaptop,
        isDesktop,
        deviceType,
        windowWidth: width,
        windowHeight: height,
        isMounted: true,
        currentDevice: exactDevice,
        isLandscape,
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return state;
}
