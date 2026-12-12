export type SurfaceTone =
  | 'navy'
  | 'brand'
  | 'sky'
  | 'white'
  | 'mist'
  | 'ink'
  | 'transparent';

export interface WaveDividerProps {
  from: SurfaceTone;
  to: Exclude<SurfaceTone, 'transparent'>;
  flip?: boolean;
  invertY?: boolean;
  className?: string;
}

const BG_MAP: Record<SurfaceTone, string> = {
  navy: 'bg-navy',
  brand: 'bg-brand',
  sky: 'bg-sky',
  white: 'bg-white',
  mist: 'bg-mist',
  ink: 'bg-ink',
  transparent: 'bg-transparent',
};

const FILL_MAP: Record<Exclude<SurfaceTone, 'transparent'>, string> = {
  navy: 'fill-navy',
  brand: 'fill-brand',
  sky: 'fill-sky',
  white: 'fill-white',
  mist: 'fill-mist',
  ink: 'fill-ink',
};

export function WaveDivider({
  from,
  to,
  flip = false,
  invertY = false,
  className = '',
}: WaveDividerProps) {
  const transformClasses = [
    flip ? 'scale-x-[-1]' : '',
    invertY ? 'scale-y-[-1]' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${BG_MAP[from]} -mt-px ${className}`.trim()}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full h-10 sm:h-14 md:h-16 ${FILL_MAP[to]} ${transformClasses}`}
      >
        <path d="M0,28 C260,72 520,0 820,34 C1080,62 1280,18 1440,36 L1440,72 L0,72 Z" />
      </svg>
    </div>
  );
}
