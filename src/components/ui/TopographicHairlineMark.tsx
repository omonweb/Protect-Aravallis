export function TopographicHairlineMark({ light = false }: { light?: boolean }) {
  const stroke = light ? "#F4F1EA" : "#121311";
  return (
    <svg
      width="24"
      height="20"
      viewBox="0 0 24 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M1 14.5L7.5 6.5L13 11.5L17.5 4.5L23 14.5"
        stroke={stroke}
        strokeWidth="1.6"
      />
      <path d="M1 18.5H23" stroke="#C2411D" strokeWidth="1.8" />
    </svg>
  );
}
