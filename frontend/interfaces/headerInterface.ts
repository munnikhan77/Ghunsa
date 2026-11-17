export interface HeaderNavLink {
  label: string;
  to: string;
}

export interface HeaderContent {
  orgNameNepali: string;
  orgName: string;
  logoAlt: string;
  contactButton: string;
  navLinks: HeaderNavLink[];
  searchPlaceholder: string;
  languageSwitch: {
    ariaSwitchToEnglish: string;
    ariaSwitchToNepali: string;
    english: string;
    nepali: string;
  };
  mobileMenuAria: string;
}
