export function Icon({
  name,
}: {
  name: "arrow" | "arrowLeft" | "menu" | "moon" | "search" | "sun" | "x";
}) {
  const paths = {
    arrow: (
      <>
        <path d="M4 12h15" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    arrowLeft: (
      <>
        <path d="M20 12H5" />
        <path d="m10 7-5 5 5 5" />
      </>
    ),
    menu: (
      <>
        <path d="M3 6h18M3 12h18M3 18h18" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
      </>
    ),
    x: <path d="m5 5 14 14M19 5 5 19" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    moon: <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z" />,
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      {paths[name]}
    </svg>
  );
}

export function SocialIcon({ name }: { name: "instagram" | "tiktok" | "x" | "youtube" }) {
  const paths = {
    x: <path d="M5 4l14 16M19 4 5 20" />,
    youtube: (
      <>
        <path d="M21 12c0 3.2-.4 5.1-1.1 5.8-.8.8-3.2 1.2-7.9 1.2s-7.1-.4-7.9-1.2C3.4 17.1 3 15.2 3 12s.4-5.1 1.1-5.8C4.9 5.4 7.3 5 12 5s7.1.4 7.9 1.2c.7.7 1.1 2.6 1.1 5.8Z" />
        <path d="m10 9 5 3-5 3V9Z" />
      </>
    ),
    instagram: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
      </>
    ),
    tiktok: (
      <>
        <path d="M14 4v11.2a4 4 0 1 1-3.5-4" />
        <path d="M14 4c.6 3 2.2 4.7 5 5" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      {paths[name]}
    </svg>
  );
}
