type CharacterSymbolProps = {
  number: number;
  accent: string;
};

export function CharacterSymbol({ number, accent }: CharacterSymbolProps) {
  const stroke = accent;

  switch (number) {
    case 1:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          <line x1="40" y1="100" x2="40" y2="30" stroke={stroke} strokeWidth="1.5" />
          <line x1="60" y1="100" x2="60" y2="20" stroke={stroke} strokeWidth="1.5" />
          <line x1="80" y1="100" x2="80" y2="30" stroke={stroke} strokeWidth="1.5" />
          <circle cx="60" cy="14" r="3" fill={stroke} />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          <path
            d="M20 60 Q60 20 100 60 Q60 100 20 60"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M20 62 Q60 22 100 62"
            fill="none"
            stroke={stroke}
            strokeWidth="1"
            opacity="0.5"
          />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          <ellipse cx="60" cy="50" rx="28" ry="12" fill="none" stroke={stroke} strokeWidth="1.5" />
          <circle cx="45" cy="75" r="2" fill={stroke} />
          <circle cx="60" cy="80" r="2" fill={stroke} />
          <circle cx="75" cy="75" r="2" fill={stroke} />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          <path d="M30 30 L30 90 M90 30 L90 90 M30 30 L90 30 M30 90 L90 90" fill="none" stroke={stroke} strokeWidth="1.5" />
          <line x1="30" y1="90" x2="90" y2="30" stroke={stroke} strokeWidth="1" opacity="0.6" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          <path
            d="M60 20 Q85 40 75 65 Q65 90 60 100 Q55 90 45 65 Q35 40 60 20"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <circle cx="60" cy="58" r="4" fill={stroke} />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          {[
            [60, 30],
            [86, 45],
            [86, 75],
            [60, 90],
            [34, 75],
            [34, 45],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="3" fill={stroke} />
              <line x1="60" y1="60" x2={cx} y2={cy} stroke={stroke} strokeWidth="0.75" opacity="0.5" />
            </g>
          ))}
        </svg>
      );
    case 7:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          <polygon points="60,20 95,95 25,95" fill="none" stroke={stroke} strokeWidth="1.5" />
          <circle cx="60" cy="62" r="14" fill="none" stroke={stroke} strokeWidth="1" />
          <line x1="60" y1="48" x2="60" y2="95" stroke={stroke} strokeWidth="1" opacity="0.5" />
        </svg>
      );
    case 8:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          <path
            d="M60 15 Q95 35 95 60 Q95 85 60 105 Q25 85 25 60 Q25 35 60 15"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <line x1="25" y1="60" x2="95" y2="60" stroke={stroke} strokeWidth="1" />
        </svg>
      );
    case 9:
      return (
        <svg viewBox="0 0 120 120" className="character-symbol" aria-hidden="true">
          {[0, 1, 2].flatMap((row) =>
            [0, 1, 2].map((col) => {
              const cx = 35 + col * 25;
              const cy = 35 + row * 25;
              const isCenter = row === 1 && col === 1;
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={cx}
                  cy={cy}
                  r={isCenter ? 5 : 3}
                  fill={stroke}
                  opacity={isCenter ? 1 : 0.45}
                />
              );
            }),
          )}
        </svg>
      );
    default:
      return null;
  }
}
