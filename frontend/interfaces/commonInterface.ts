export interface CommonNavLink {
  label: string;
  to: string;
}

export interface CommonContent {
  footer: {
    logoAlt: string;
    orgNameNepali: string;
    orgName: string;
    headlineLead: string;
    headlineAccent: string;
    headlineTail: string;
    description: string;
    navLinks: CommonNavLink[];
    copyright: string;
    designedBy: string;
    developerName: string;
    developerUrl: string;
    developerLogoAlt: string;
  };
  pagination: {
    previous: string;
    next: string;
  };
  errorPage: {
    illustrationAlt: string;
    title: string;
    body: string;
    backHome: string;
  };
}
