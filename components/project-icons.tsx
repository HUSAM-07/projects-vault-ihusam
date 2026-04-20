export function TradingIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" className={className}>
      <style>{`
        .chart-line { animation: chart-draw 2.5s ease-in-out infinite; stroke-dasharray: 80; stroke-dashoffset: 80; }
        .chart-dot { animation: dot-pop 2.5s ease-in-out infinite; }
        .pulse-ring { animation: ring-pulse 2s ease-out infinite; }
        @keyframes chart-draw { 0% { stroke-dashoffset: 80; } 40%, 100% { stroke-dashoffset: 0; } }
        @keyframes dot-pop { 0%, 30% { r: 0; } 40% { r: 2.5; } 50% { r: 2; } 100% { r: 2; } }
        @keyframes ring-pulse { 0% { r: 2; opacity: 0.6; } 100% { r: 8; opacity: 0; } }
      `}</style>
      <rect x="4" y="4" width="40" height="40" rx="0" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <line x1="8" y1="38" x2="40" y2="38" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <line x1="8" y1="30" x2="40" y2="30" stroke="currentColor" strokeWidth="0.5" opacity="0.15" strokeDasharray="2 2" />
      <line x1="8" y1="22" x2="40" y2="22" stroke="currentColor" strokeWidth="0.5" opacity="0.15" strokeDasharray="2 2" />
      <line x1="8" y1="14" x2="40" y2="14" stroke="currentColor" strokeWidth="0.5" opacity="0.15" strokeDasharray="2 2" />
      <polyline className="chart-line" points="8,32 14,28 20,34 26,20 32,16 38,10" fill="none" stroke="#E07C4C" strokeWidth="2" strokeLinecap="square" />
      <circle className="chart-dot" cx="38" cy="10" fill="#E07C4C" />
      <circle className="pulse-ring" cx="38" cy="10" fill="none" stroke="#E07C4C" strokeWidth="1" />
    </svg>
  );
}

export function AIBrainIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" className={className}>
      <style>{`
        .synapse { animation: synapse-fire 3s ease-in-out infinite; }
        .synapse-2 { animation: synapse-fire 3s ease-in-out 0.5s infinite; }
        .synapse-3 { animation: synapse-fire 3s ease-in-out 1s infinite; }
        .node-pulse { animation: node-glow 2s ease-in-out infinite; }
        .node-pulse-2 { animation: node-glow 2s ease-in-out 0.7s infinite; }
        @keyframes synapse-fire { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
        @keyframes node-glow { 0%, 100% { r: 2; } 50% { r: 3; } }
      `}</style>
      <rect x="4" y="4" width="40" height="40" rx="0" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <line className="synapse" x1="14" y1="16" x2="24" y2="24" stroke="#E07C4C" strokeWidth="1.5" opacity="0.4" />
      <line className="synapse-2" x1="14" y1="32" x2="24" y2="24" stroke="#E07C4C" strokeWidth="1.5" opacity="0.4" />
      <line className="synapse" x1="24" y1="24" x2="34" y2="16" stroke="#E07C4C" strokeWidth="1.5" opacity="0.4" />
      <line className="synapse-3" x1="24" y1="24" x2="34" y2="32" stroke="#E07C4C" strokeWidth="1.5" opacity="0.4" />
      <line className="synapse-2" x1="14" y1="16" x2="14" y2="32" stroke="#E07C4C" strokeWidth="1" opacity="0.2" />
      <line className="synapse-3" x1="34" y1="16" x2="34" y2="32" stroke="#E07C4C" strokeWidth="1" opacity="0.2" />
      <circle className="node-pulse" cx="14" cy="16" fill="#E07C4C" />
      <circle className="node-pulse-2" cx="14" cy="32" fill="#E07C4C" />
      <circle cx="24" cy="24" r="3" fill="#E07C4C" />
      <circle className="node-pulse-2" cx="34" cy="16" fill="#E07C4C" />
      <circle className="node-pulse" cx="34" cy="32" fill="#E07C4C" />
    </svg>
  );
}

export function TerminalIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" className={className}>
      <style>{`
        .cursor-blink { animation: cursor-flash 1s step-end infinite; }
        .prompt-char { animation: type-in 2s steps(1) infinite; }
        @keyframes cursor-flash { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }
        @keyframes type-in { 0%, 50% { opacity: 0; } 51%, 100% { opacity: 1; } }
      `}</style>
      <rect x="4" y="4" width="40" height="40" rx="0" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <rect x="4" y="4" width="40" height="8" fill="currentColor" opacity="0.1" />
      <circle cx="9" cy="8" r="1.5" fill="#E07C4C" opacity="0.8" />
      <circle cx="14" cy="8" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="19" cy="8" r="1.5" fill="currentColor" opacity="0.3" />
      <text x="8" y="22" fill="#E07C4C" fontSize="7" fontFamily="monospace">$</text>
      <text className="prompt-char" x="15" y="22" fill="currentColor" fontSize="7" fontFamily="monospace" opacity="0.7">_</text>
      <rect className="cursor-blink" x="21" y="16" width="5" height="8" fill="#E07C4C" opacity="0.6" />
      <rect x="8" y="28" width="20" height="1" fill="currentColor" opacity="0.15" />
      <rect x="8" y="32" width="14" height="1" fill="currentColor" opacity="0.1" />
      <rect x="8" y="36" width="24" height="1" fill="currentColor" opacity="0.1" />
    </svg>
  );
}

export function ResearchIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" className={className}>
      <style>{`
        .bell-ring { animation: bell-swing 2s ease-in-out infinite; transform-origin: 36px 10px; }
        .page-flip { animation: flip 3s ease-in-out infinite; transform-origin: 10px 24px; }
        @keyframes bell-swing { 0%, 100% { transform: rotate(0deg); } 15% { transform: rotate(15deg); } 30% { transform: rotate(-10deg); } 45% { transform: rotate(5deg); } 60% { transform: rotate(0deg); } }
        @keyframes flip { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(0.95); } }
      `}</style>
      <rect x="4" y="4" width="40" height="40" rx="0" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <g className="page-flip">
        <rect x="10" y="10" width="22" height="28" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <rect x="14" y="15" width="14" height="1" fill="currentColor" opacity="0.3" />
        <rect x="14" y="19" width="10" height="1" fill="currentColor" opacity="0.2" />
        <rect x="14" y="23" width="14" height="1" fill="currentColor" opacity="0.3" />
        <rect x="14" y="27" width="8" height="1" fill="currentColor" opacity="0.2" />
        <rect x="14" y="31" width="12" height="1" fill="currentColor" opacity="0.2" />
      </g>
      <g className="bell-ring">
        <path d="M33,14 L36,10 L39,14" fill="none" stroke="#E07C4C" strokeWidth="1.5" strokeLinecap="square" />
        <circle cx="36" cy="15" r="1" fill="#E07C4C" />
      </g>
    </svg>
  );
}

export function ContentIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" className={className}>
      <style>{`
        .compress-top { animation: squeeze-down 2.5s ease-in-out infinite; }
        .compress-bot { animation: squeeze-up 2.5s ease-in-out infinite; }
        .spark { animation: spark-pop 2.5s ease-in-out infinite; }
        @keyframes squeeze-down { 0%, 100% { transform: translateY(0); } 40%, 60% { transform: translateY(6px); } }
        @keyframes squeeze-up { 0%, 100% { transform: translateY(0); } 40%, 60% { transform: translateY(-6px); } }
        @keyframes spark-pop { 0%, 30%, 70%, 100% { opacity: 0; } 45%, 55% { opacity: 1; } }
      `}</style>
      <rect x="4" y="4" width="40" height="40" rx="0" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <g className="compress-top">
        <rect x="12" y="10" width="24" height="2" fill="currentColor" opacity="0.3" />
        <rect x="12" y="14" width="18" height="2" fill="currentColor" opacity="0.2" />
        <rect x="12" y="18" width="22" height="2" fill="currentColor" opacity="0.25" />
      </g>
      <g className="compress-bot">
        <rect x="12" y="28" width="20" height="2" fill="currentColor" opacity="0.25" />
        <rect x="12" y="32" width="16" height="2" fill="currentColor" opacity="0.2" />
        <rect x="12" y="36" width="24" height="2" fill="currentColor" opacity="0.3" />
      </g>
      <line className="spark" x1="20" y1="24" x2="28" y2="24" stroke="#E07C4C" strokeWidth="2" strokeLinecap="square" />
      <line className="spark" x1="24" y1="20" x2="24" y2="28" stroke="#E07C4C" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

export function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" className={className}>
      <style>{`
        .bar-1 { animation: bar-grow 2s ease-in-out infinite; transform-origin: 12px 38px; }
        .bar-2 { animation: bar-grow 2s ease-in-out 0.2s infinite; transform-origin: 20px 38px; }
        .bar-3 { animation: bar-grow 2s ease-in-out 0.4s infinite; transform-origin: 28px 38px; }
        .bar-4 { animation: bar-grow 2s ease-in-out 0.6s infinite; transform-origin: 36px 38px; }
        .counter { animation: count-up 1.5s ease-out infinite; }
        @keyframes bar-grow { 0% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } 100% { transform: scaleY(0.3); } }
        @keyframes count-up { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
      `}</style>
      <rect x="4" y="4" width="40" height="40" rx="0" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <text className="counter" x="8" y="16" fill="#E07C4C" fontSize="8" fontFamily="monospace" fontWeight="bold">2K+</text>
      <text x="28" y="15" fill="currentColor" fontSize="5" fontFamily="monospace" opacity="0.3">/day</text>
      <line x1="8" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="0.5" opacity="0.15" />
      <rect className="bar-1" x="10" y="24" width="6" height="14" fill="#E07C4C" opacity="0.6" />
      <rect className="bar-2" x="18" y="28" width="6" height="10" fill="#E07C4C" opacity="0.45" />
      <rect className="bar-3" x="26" y="22" width="6" height="16" fill="#E07C4C" opacity="0.7" />
      <rect className="bar-4" x="34" y="26" width="6" height="12" fill="#E07C4C" opacity="0.55" />
    </svg>
  );
}
