// Single source of truth for brand, company info, domain and shared legal copy.
// Every page, form, footer and legal page must import from this file.
// Never hardcode these values anywhere else.
const BRAND_NAME = 'Insure My Auto Help';
const DOMAIN = 'insuremyautohelp.com';
const LEGAL_ENTITY = 'QuinStreet, Inc.';
const SUPPORT_EMAIL = 'support@insuremyautohelp.com';

const sampleMessages: string[] = [
  // 1-3: account notifications
  `${BRAND_NAME}: You're signed up for ${BRAND_NAME} texts! Msg frequency varies. Msg & data rates may apply. Reply HELP for help. Reply STOP to opt out.`,
  `${BRAND_NAME}: Your car insurance policy renews next month. Review your coverage with our checklist at https://${DOMAIN}/checklist. Reply STOP to opt out.`,
  `${BRAND_NAME}: Reminder: the vehicle registration month you saved is coming up. Check your state's renewal steps before it expires. Reply STOP to opt out.`,
  // 4-5: promotional
  `${BRAND_NAME}: Collision vs. comprehensive, what's the difference? Find out in 2 minutes at https://${DOMAIN}/decoder. Reply STOP to opt out.`,
  `${BRAND_NAME}: Fender-bender tip: take photos before moving the cars. See the full playbook at https://${DOMAIN}/playbook. Reply STOP to opt out.`,
];

export const siteConfig = {
  brandName: BRAND_NAME,
  domain: DOMAIN,
  websiteUrl: `https://${DOMAIN}`,
  legalEntity: LEGAL_ENTITY,
  tagline: 'Know your policy before you need it.',

  address: '950 Tower Lane, Suite 1200, Foster City, CA 94404, United States',
  addressLine1: '950 Tower Lane, Suite 1200',
  addressLine2: 'Foster City, CA 94404',
  addressCountry: 'United States',
  supportEmail: SUPPORT_EMAIL,
  supportEmailHref: `mailto:${SUPPORT_EMAIL}`,
  supportPhone: '(408) 646-9237',
  supportPhoneTel: 'tel:+14086469237',
  hours: 'We reply to messages within 2 business days.',
  lastUpdated: 'December 7, 2026',

  // Front-end only Subscriber Login accepted by the sign-up form
  demoSubscriberLogin: '1234',

  siteTitle: `${BRAND_NAME} | Your digital glovebox for car insurance`,
  siteDescription: `${BRAND_NAME} is a free car insurance organizer and reminder service for drivers. Plain-English policy guides, reminders for renewal, ID card and registration dates, and an after-accident checklist.`,

  programName: `${BRAND_NAME} Reminders & Tips`,

  // Use this exact first sentence on Home, About, Signup and the footer.
  positioning:
    'Insure My Auto Help is a free car insurance organizer and reminder service for drivers, a brand of QuinStreet, Inc.',

  whatWeDontDo:
    "We're not an insurer, agent or broker. No quotes, no rate comparisons, no sales calls, and we never sell or share your information with insurers or agents.",

  // Shown above the footer copyright line on every page, and in Terms.
  disclaimer:
    'Insure My Auto Help is an educational resource and reminder service, a brand of QuinStreet, Inc. We are not an insurance company, agent or broker. We do not sell insurance, provide quotes, compare rates or recommend insurers, and we never sell or share your information with insurers, agents or other third parties. Always review coverage decisions with your own insurer. Message frequency varies. Msg & data rates may apply. Consent to receive text messages is not a condition of purchase.',

  // 1-3 = account notifications, 4-5 = promotional
  sampleMessages,
  accountMessages: sampleMessages.slice(0, 3),
  promotionalMessages: sampleMessages.slice(3),

  noSharingSentence:
    'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.',

  mobileSharingSentence:
    'Mobile numbers and SMS opt-in data are never shared with service providers or third parties for marketing purposes.',

  textsNeverLine: `${BRAND_NAME} will never text you asking for your policy number, VIN, driver's license number, Social Security number, password or payment information.`,

  // SMS keyword responses (shown word for word on the SMS Policy page)
  keywordResponses: {
    start: `${BRAND_NAME}: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel`,
    help: `${BRAND_NAME}: ${SUPPORT_EMAIL} for help. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel.`,
    stop: `${BRAND_NAME}: You have successfully been unsubscribed & will not receive any more messages from this number. Reply START to resubscribe`,
  },

  // Consent copy for the two optional SMS checkboxes on /signup. The trailing
  // "See our Terms of Service and Privacy Policy." is rendered with live links.
  consent: {
    transactionalLabel: 'Transactional Account Notification',
    transactionalText: `By checking this box, I agree to receive transactional text messages from ${BRAND_NAME} about my account, including renewal, ID card and registration reminders I set and verification codes, at the mobile number provided. Msg frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out. Consent is optional and not a condition of purchase. See our`,
    promotionalLabel: 'Promotional Marketing',
    promotionalText: `By checking this box, I agree to receive promotional and marketing text messages from ${BRAND_NAME}, including car insurance education tips and new guides, at the mobile number provided. Msg frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out. Consent is optional and not a condition of purchase. See our`,
  },
} as const;

export const NAV_LINKS = [
  { href: '/decoder', label: 'Decoder' },
  { href: '/checklist', label: 'Checklist' },
  { href: '/playbook', label: 'Playbook' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const FOOTER_GROUPS = [
  {
    title: 'Resources',
    links: [
      { href: '/decoder', label: 'Decoder' },
      { href: '/checklist', label: 'Checklist' },
      { href: '/playbook', label: 'Playbook' },
    ],
  },
  {
    title: 'Account',
    links: [
      { href: '/login', label: 'Subscriber Login' },
      { href: '/signup', label: 'Create account' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/sms-policy', label: 'SMS Policy' },
    ],
  },
];

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

