import { useEffect, useState } from 'react';

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

    const userAgent = navigator.userAgent.toLowerCase();
    const mobileKeywords = ['android', 'webos', 'iphone', 'ipad', 'ipod', 'blackberry', 'windows phone', 'mobile'];

    const isMobileUA = mobileKeywords.some((keyword) => userAgent.includes(keyword));

    const isMobileDevice = mql.matches || (isMobileUA && window.innerWidth <= 768);

    const onChange = () => setIsMobile(isMobileDevice);

    mql.addEventListener('change', onChange);

    setIsMobile(isMobileDevice);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return !!isMobile;
}
