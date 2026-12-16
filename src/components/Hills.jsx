export default function Hills() {
  return (
    <svg
      className="hills"
      aria-hidden="true"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        d="M0 180 C240 100 420 220 720 150 C1000 85 1200 190 1440 120 L1440 320 L0 320 Z"
        fill="var(--hill-1)"
      />
      <path
        d="M0 230 C260 170 480 270 760 210 C1030 155 1230 250 1440 200 L1440 320 L0 320 Z"
        fill="var(--hill-2)"
      />
      <path
        d="M0 280 C300 240 520 310 820 265 C1100 225 1280 290 1440 260 L1440 320 L0 320 Z"
        fill="var(--hill-3)"
      />
    </svg>
  );
}