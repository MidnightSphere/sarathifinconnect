export const officeHours = {
  weekdays: "Monday – Saturday: 9:30 AM – 7:00 PM",
  sunday: "Sunday: Closed",
  opens: "09:30",
  closes: "19:00",
  days: [
    "https://schema.org/Monday",
    "https://schema.org/Tuesday",
    "https://schema.org/Wednesday",
    "https://schema.org/Thursday",
    "https://schema.org/Friday",
    "https://schema.org/Saturday",
  ],
};

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/sarathifinconnect/",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sarathi_finconnect/",
  },
];

export const contactInfo = {
  address: "Office No. 415, 4th Floor, Imperial Arc, Waghawadi Road, Opp. Shamaldas College Gate, Bhavnagar, Gujarat 364001, India",
  mapQuery: "Office No. 415, 4th Floor, Imperial Arc, Waghawadi Road, Opp. Shamaldas College Gate, Bhavnagar, Gujarat 364001, India",
  phone: "+91 72 03 003 003",
  email: "info@sarathifinconnect.com",
  hours: `${officeHours.weekdays} ${officeHours.sunday}`,
  social: socialLinks,
};
