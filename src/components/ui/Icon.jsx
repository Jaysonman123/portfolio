const PATHS = {
  arrow: <path d="M7 17L17 7M8 7h9v9" />,
  right: <path d="M4 12h16M14 6l6 6-6 6" />,
  up: <path d="M12 19V5M5 12l7-7 7 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  prev: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  play: <path d="M7 4l13 8-13 8z" />,
  images: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></>,
  file: <path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6" />,
  email: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="3" /><path d="M11 18h2" /></>,
  telegram: <path d="M21 4L3 11l6 2 2 6 3-4 5 4zM9 13l12-9" />,
  facebook: <path d="M14 21v-8h3l.5-4H14V7c0-1.200.500-2 2-2h2V2h-3c-3 0-5 1.800-5 5v2H7v4h3v8" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></>,
  chat: <path d="M21 12a8 8 0 0 1-8 8H4l1.700-3.400A8 8 0 1 1 21 12zM9 12h.01M13 12h.01M17 12h.01" />,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.500" /></>,
};

export default function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
