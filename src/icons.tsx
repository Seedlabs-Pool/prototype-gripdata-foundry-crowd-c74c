import type { CSSProperties } from 'react';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

type IconProps = { size?: number; style?: CSSProperties };

export function LogoMark({ size = 34, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 32 32' style={style} aria-hidden='true' focusable='false'>
      <rect x='1.5' y='1.5' width='29' height='29' rx='9' fill='#f5a524' />
      <path d='M10 8.5v7.5a6 6 0 0 0 12 0V8.5' fill='none' stroke='#1c1204' strokeWidth='3' strokeLinecap='round' />
      <circle cx='16' cy='23.5' r='2.6' fill='#1c1204' />
    </svg>
  );
}

export function IconCheck({ size = 16, style }: IconProps) {
  return <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'><path {...S} d='M5 12.5l4.5 4.5L19 7' /></svg>;
}

export function IconX({ size = 16, style }: IconProps) {
  return <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'><path {...S} d='M6 6l12 12M18 6L6 18' /></svg>;
}

export function IconPlus({ size = 16, style }: IconProps) {
  return <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'><path {...S} d='M12 5v14M5 12h14' /></svg>;
}

export function IconArrowRight({ size = 16, style }: IconProps) {
  return <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'><path {...S} d='M4 12h15' /><path {...S} d='M13.5 6.5L19 12l-5.5 5.5' /></svg>;
}

export function IconRig({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <g {...S}>
        <rect x='5' y='3' width='14' height='10' rx='2.5' />
        <circle cx='12' cy='8' r='2.6' />
        <path d='M9 13v6M15 13v6M9 19H6.5M15 19h2.5' />
      </g>
    </svg>
  );
}

export function IconClipboard({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <g {...S}>
        <path d='M9 4.5H7.5a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2H15' />
        <rect x='9' y='3' width='6' height='3.5' rx='1.2' />
        <path d='M9 12h6M9 16h4' />
      </g>
    </svg>
  );
}

export function IconShield({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <path {...S} d='M12 3l7.5 3v5.6c0 4.6-3.1 7.8-7.5 9.4-4.4-1.6-7.5-4.8-7.5-9.4V6z' />
      <path {...S} d='M8.8 12l2.2 2.2 4.2-4.4' />
    </svg>
  );
}

export function IconSpark({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <path d='M12 3l2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1z' fill='currentColor' />
    </svg>
  );
}

export function IconGlobe({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <circle {...S} cx='12' cy='12' r='9' />
      <path {...S} d='M3 12h18' />
      <ellipse {...S} cx='12' cy='12' rx='4.4' ry='9' />
    </svg>
  );
}

export function IconDepth({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <path {...S} d='M3 8c3-2.6 6-2.6 9 0s6 2.6 9 0' />
      <path {...S} d='M3 15c3-2.6 6-2.6 9 0s6 2.6 9 0' />
    </svg>
  );
}

export function IconClock({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <circle {...S} cx='12' cy='12' r='9' />
      <path {...S} d='M12 7.5V12l3.2 2' />
    </svg>
  );
}

export function IconLayers({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <path {...S} d='M12 3.5l8.5 4.7L12 12.9 3.5 8.2z' />
      <path {...S} d='M3.5 12.6L12 17.3l8.5-4.7' />
      <path {...S} d='M3.5 16.6L12 21.3l8.5-4.7' />
    </svg>
  );
}

export function IconTruck({ size = 16, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' style={style} aria-hidden='true' focusable='false'>
      <g {...S}>
        <path d='M2.5 6.5H14V16H2.5z' />
        <path d='M14 9.5h4.2L21 12.6V16h-7' />
        <circle cx='6.8' cy='17.8' r='1.9' />
        <circle cx='17' cy='17.8' r='1.9' />
      </g>
    </svg>
  );
}
