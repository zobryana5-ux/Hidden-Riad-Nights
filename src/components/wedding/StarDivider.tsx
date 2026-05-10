export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`star-divider ${className}`}>
      <Star /> <Star small /> <Star /> <Star small /> <Star />
    </div>
  );
}

function Star({ small = false }: { small?: boolean }) {
  const s = small ? 8 : 12;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2 L14 9 L21 9.5 L15.5 14 L17.5 21 L12 17 L6.5 21 L8.5 14 L3 9.5 L10 9 Z" />
    </svg>
  );
}
