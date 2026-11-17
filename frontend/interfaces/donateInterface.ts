export interface DonateImpactItem {
  amount: string;
  description: string;
}

export interface DonateContent {
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    headlineAccent: string;
    intro: string;
    educationFund: string;
    educationFundNote: string;
    healthcareAccess: string;
    healthcareAccessNote: string;
  };
  form: {
    headingLead: string;
    headingAccent: string;
    currency: string;
    amountLabel: string;
    donorNameLabel: string;
    donorNamePlaceholder: string;
    messageLabel: string;
    submit: string;
  };
  schools: {
    heading: string;
    intro: string;
    items: DonateImpactItem[];
  };
  health: {
    eyebrow: string;
    heading: string;
    body: string;
    kitsLabel: string;
    campsLabel: string;
    imageAlt: string;
    pillTitle: string;
    pillBody: string;
  };
  digital: {
    eyebrow: string;
    heading: string;
    bodyLead: string;
    bodyHighlight: string;
    bodyTail: string;
    imageAlt: string;
    pillTitle: string;
    pillBody: string;
    bullets: string[];
  };
  dialog: {
    payWith: (amount: string, method: string) => string;
    esewa: string;
    khalti: string;
  };
}
