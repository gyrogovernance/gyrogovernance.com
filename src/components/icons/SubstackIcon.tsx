interface SubstackIconProps {
  className?: string;
}

export default function SubstackIcon({ className = "w-4 h-4" }: SubstackIconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM21.321 18.66H1.46v-2.836h19.861v2.836zM22.539 13.45H1.46v-2.836h21.08v2.836z" />
    </svg>
  );
}
