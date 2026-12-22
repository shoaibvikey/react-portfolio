import React from 'react';

export function Icon({ name, size = 20, ...props }) {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    diagonal: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></>,
    grid: <><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="14" y="3" width="7" height="8" rx="2"/><rect x="3" y="14" width="8" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    education: <><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7"/></>,
    award: <><circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8"/></>,
    code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export function TechIcon({ name, size = 22 }) {
  let graphic;
  switch (name) {
    case 'Java': graphic = <><g fill="none" strokeLinecap="round" strokeWidth="1.6"><path d="M13 2c-5 4 4 4 0 8m4-7c-3 3 3 4-1 7" stroke="#df6a38"/><path d="M4 14c0 5 3 7 8 7s8-3 8-7M4 14c4 2 12 2 16 0m0 1c4-1 4 4-1 4M3 23h17" stroke="#3478a5"/></g></>; break;
    case 'Spring Boot': graphic = <><path d="M21 3C10 2 3 7 3 15c0 4 4 6 8 6 8 0 12-8 10-18Z" fill="#65a943"/><path d="M3 21c4-6 9-10 15-14" stroke="white" strokeWidth="1.6" fill="none" strokeLinecap="round"/></>; break;
    case 'Hibernate': graphic = <><g fill="none" stroke="#9b8240" strokeWidth="1.7"><path d="m12 2 8 5v10l-8 5-8-5V7z"/><path d="m4 7 8 5 8-5m-8 5v10M8 5l8 5v7"/></g></>; break;
    case 'React': graphic = <g fill="none" stroke="#1689bd" strokeWidth="1.55"><ellipse cx="12" cy="12" rx="11" ry="4.2"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.8" fill="#1689bd" stroke="none"/></g>; break;
    case 'JavaScript': graphic = <><rect x="2" y="2" width="20" height="20" rx="2" fill="#f4cb39"/><text x="20" y="18.5" textAnchor="end" fill="#332b0e" fontSize="11" fontWeight="800" fontFamily="Arial">JS</text></>; break;
    case 'TypeScript': graphic = <><rect x="2" y="2" width="20" height="20" rx="2" fill="#3178c6"/><text x="20" y="18.5" textAnchor="end" fill="white" fontSize="11" fontWeight="800" fontFamily="Arial">TS</text></>; break;
    case 'HTML': graphic = <><path d="m3 2 2 18 7 2 7-2 2-18z" fill="#e65a30"/><path d="M7 6h10l-.3 2H9.5l.2 2h6.7l-.7 7-3.7 1-3.7-1-.3-3.5h2.2l.2 1.8 1.6.5 1.7-.5.3-3.2H7.5z" fill="white"/></>; break;
    case 'CSS': graphic = <><path d="m3 2 2 18 7 2 7-2 2-18z" fill="#2672c7"/><path d="M7 6h10l-.3 2h-6.8l.2 2h6.3l-.7 7-3.7 1-3.7-1-.3-3.2h2.2l.2 1.5 1.6.5 1.7-.5.3-3.2H7.5l-.3-2h6.9l.2-2H7.2z" fill="white"/></>; break;
    case 'Git': graphic = <><rect x="4" y="4" width="16" height="16" rx="2" transform="rotate(45 12 12)" fill="#e85c3c"/><path d="m8 6 8 8M11 9v8" stroke="white" strokeWidth="1.7"/><g fill="white"><circle cx="11" cy="9" r="1.7"/><circle cx="16" cy="14" r="1.7"/><circle cx="11" cy="17" r="1.7"/></g></>; break;
    case 'Figma': graphic = <><path d="M12 2H8a4 4 0 0 0 0 8h4z" fill="#f36b55"/><path d="M12 2h4a4 4 0 0 1 0 8h-4z" fill="#ff9b91"/><path d="M12 10H8a4 4 0 0 0 0 8h4z" fill="#a35cf5"/><circle cx="16" cy="14" r="4" fill="#21b9ef"/><path d="M12 18H8a4 4 0 1 0 4 4z" fill="#0fbd83"/></>; break;
    case 'Vite': graphic = <><path d="m2 4 10 18L22 4l-9 2z" fill="#7464e8"/><path d="m13 1-6 12 5-1-1 7 7-13-5 1z" fill="#f7c945"/></>; break;
    default: graphic = <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" fill="none" stroke="currentColor" strokeWidth="1.7"/>;
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">{graphic}</svg>;
}
