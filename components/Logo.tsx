export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="flex-none">
      <path d="M32 4 56 22V34L32 16 8 34V22Z" fill="#2fa35a" />
      <path d="M32 21 56 39V47L32 29 8 47V39Z" fill="#ffb020" />
      <path d="M32 34 56 52V60L32 42 8 60V52Z" fill="#ff6a3d" />
    </svg>
  );
}
