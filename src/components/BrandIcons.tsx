import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Set de íconos institucionales duotono hechos a medida para Colegio Monteverde.
 * Paleta: Carmesí institucional (#991B31), relleno rosado suave (#FBE6E9), acento dorado (#D97706 / #F59E0B).
 */

export function AdmissionBadgeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 5L4 11L16 17L28 11L16 5Z"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 13.5V21C8.5 23.2 11.9 25.5 16 25.5C20.1 25.5 23.5 23.2 23.5 21V13.5"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 12.2V20.5"
        stroke="#D97706"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="26" cy="22" r="2" fill="#F59E0B" />
      <path
        d="M16 9.5L17 11.3L19 11.6L17.5 13L17.9 15L16 14L14.1 15L14.5 13L13 11.6L15 11.3L16 9.5Z"
        fill="#F59E0B"
      />
    </svg>
  );
}

export function ProtocolShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 4L26 8V15.5C26 21.8 21.7 26.5 16 28.5C10.3 26.5 6 21.8 6 15.5V8L16 4Z"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle
        cx="15"
        cy="15"
        r="4.25"
        fill="#FFFFFF"
        stroke="#991B31"
        strokeWidth="1.75"
      />
      <path
        d="M18.2 18.2L21.5 21.5"
        stroke="#D97706"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M13.5 15L14.6 16.1L16.8 13.8"
        stroke="#991B31"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FullCollegePortalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect
        x="4"
        y="6"
        width="24"
        height="17"
        rx="3"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
      />
      <path
        d="M10 26.5H22"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M16 23V26.5"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M9.5 11.5C11.8 10.7 14.3 11 16 12.2C17.7 11 20.2 10.7 22.5 11.5V18.5C20.2 17.7 17.7 18 16 19.2C14.3 18 11.8 17.7 9.5 18.5V11.5Z"
        fill="#FFFFFF"
        stroke="#991B31"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M16 12.2V19.2" stroke="#D97706" strokeWidth="1.5" />
    </svg>
  );
}

export function TuitionCardIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect
        x="4"
        y="7.5"
        width="24"
        height="17"
        rx="3.5"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
      />
      <path d="M4.5 13H27.5" stroke="#991B31" strokeWidth="1.75" />
      <rect x="8" y="16.5" width="6.5" height="4" rx="1" fill="#F59E0B" />
      <circle cx="23" cy="22.5" r="5" fill="#991B31" />
      <path
        d="M20.8 22.5L22.3 24L25.4 20.9"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CampusBuildingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 4L27 10.5V13H5V10.5L16 4Z"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 13V25.5H24.5V13"
        fill="#FFFFFF"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 25.5H27.5"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect
        x="13.5"
        y="18.5"
        width="5"
        height="7"
        rx="1"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="9.2" r="1.5" fill="#D97706" />
      <path d="M10.5 16.5H11.5M20.5 16.5H21.5" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BankInstitutionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 4.5L27 10H5L16 4.5Z"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 13V23M13.5 13V23M18.5 13V23M23.5 13V23"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect x="6" y="10" width="20" height="3" rx="1" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
      <path
        d="M5 23.5H27M4 26.5H28"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OfficialDocIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 3.5H14.5L18.5 7.5V20.5H6V3.5Z"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 3.5V7.5H18.5"
        stroke="#991B31"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 11.5H15.5M9 14.8H13.5"
        stroke="#991B31"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="15.5" cy="17.2" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

export function AcademicBookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5.5 8.5C9 7.2 13 7.8 16 10C19 7.8 23 7.2 26.5 8.5V23.5C23 22.2 19 22.8 16 25C13 22.8 9 22.2 5.5 23.5V8.5Z"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M16 10V25" stroke="#991B31" strokeWidth="1.75" />
      <path
        d="M9.5 13H13M9.5 16.5H12.5M19 13H22.5M19.5 16.5H22.5"
        stroke="#D97706"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InclusionHeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 26.5C16 26.5 6 20.4 6 12.8C6 9.3 8.7 6.8 12 6.8C13.9 6.8 15.3 7.7 16 9C16.7 7.7 18.1 6.8 20 6.8C23.3 6.8 26 9.3 26 12.8C26 20.4 16 26.5 16 26.5Z"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 15.2L15 17.7L20 12.5"
        stroke="#D97706"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FamilyAllianceIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="3.2" fill="#FCE7E9" stroke="#991B31" strokeWidth="1.75" />
      <circle cx="21" cy="11" r="3.2" fill="#FCE7E9" stroke="#991B31" strokeWidth="1.75" />
      <circle cx="16" cy="15.5" r="2.4" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
      <path
        d="M5.5 24.5C5.5 20.8 8 18.5 11 18.5M26.5 24.5C26.5 20.8 24 18.5 21 18.5"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M11 25C11 22 13.2 20.2 16 20.2C18.8 20.2 21 22 21 25"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IntegralGrowthIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <circle
        cx="16"
        cy="13.5"
        r="7.5"
        fill="#FCE7E9"
        stroke="#991B31"
        strokeWidth="1.75"
      />
      <path
        d="M12 19.5L10.5 27.5L16 24.8L21.5 27.5L20 19.5"
        stroke="#991B31"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 15.8L14.5 11.5L16.5 13.8L18.6 11L20.8 15.8H11.5Z"
        fill="#F59E0B"
      />
    </svg>
  );
}

export function TickerAnnouncementIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.5 8.5V11.5C3.5 12.1 4 12.5 4.5 12.5H6.5L12.5 15.5V4.5L6.5 7.5H4.5C4 7.5 3.5 7.9 3.5 8.5Z"
        fill="#FDE68A"
        stroke="#F59E0B"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M15 7.5C16.2 8.6 16.2 11.4 15 12.5M17 5.5C19 7.8 19 12.2 17 14.5"
        stroke="#FDE68A"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
