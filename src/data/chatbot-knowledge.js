import { contactInfo, officeHours, socialLinks } from "./contact.js";

export const chatbotKnowledge = {
  company: {
    name: "Sarathi FinConnect Advisory LLP",
    founder: {
      name: "Hitesh D. Makwana",
      role: "Founder and Designated Partner",
      about:
        "The About Us page says Hitesh has a background in banking and finance and has worked on home loans, loans against property, personal loans, business loans, and MSME finance. It describes leadership roles at housing finance companies across sales, credit assessment, and branch management, and states that he holds an MBA in Finance, Banking, and Insurance. The page distinguishes his prior professional experience from Sarathi FinConnect's operating history.",
    },
    description:
      "Sarathi FinConnect is a loan consultancy and financial advisory firm based in Bhavnagar, Gujarat. It helps individuals, professionals, entrepreneurs and businesses explore suitable financing options, prepare applications and coordinate with banks and financial institutions. It is an advisory firm, not a direct lender.",
    role:
      "Sarathi FinConnect helps connect customers with suitable finance options. Lenders assess applications and determine eligibility, rates, fees, terms, and approval.",
    serviceApproach: [
      "The website describes its approach as clear guidance, a transparent process, and support at every step.",
      "Its suggested customer journey is: share your requirement, explore suitable options, then get guidance through the next stage.",
      "The services page highlights quick processing, flexible tenure, and trusted and secure service. These are website service commitments, not guarantees of approval, timing, or loan terms.",
    ],
    availableLanguages: ["English", "Hindi", "Gujarati"],
    website: "https://sarathifinconnect.com/",
    socialLinks,
    websiteDevelopers: ["Krunal Rathod", "Arman Mahetar", "Bhavik Vavadiya"],
  },
  contact: {
    phone: contactInfo.phone,
    email: contactInfo.email,
    address: contactInfo.address,
    businessHours: `${officeHours.weekdays} ${officeHours.sunday}`,
    enquiry:
      "The website enquiry form asks for a name and mobile number, with loan type, email, and message optional. The site says submitted details are used only to respond to the enquiry.",
  },
  faqs: [
    {
      question: "What does Sarathi FinConnect do?",
      answer:
        "Sarathi FinConnect helps individuals and businesses explore suitable loan and finance options, with guidance and support through the process.",
    },
    {
      question: "Does Sarathi FinConnect approve loans?",
      answer:
        "No. The lender assesses the application and makes the final decision about eligibility, rates, fees, terms, and approval.",
    },
    {
      question: "Are the rates and tenures on the website guaranteed?",
      answer:
        "No. They are illustrative references only. Current offers and terms depend on the lender and the applicant's assessment.",
    },
    {
      question: "How can I contact Sarathi FinConnect?",
      answer: `Call ${contactInfo.phone} or email ${contactInfo.email}.`,
    },
    {
      question: "Where is Sarathi FinConnect located?",
      answer: contactInfo.address,
    },
    {
      question: "What happens after I send an enquiry?",
      answer:
        "The website says the team will get back to you with guidance. Your details are used only to respond to your enquiry. The site does not specify a response time.",
    },
    {
      question: "Which languages can I use to contact the team?",
      answer:
        "The website lists English, Hindi, and Gujarati as available languages.",
    },
    {
      question: "How does the guidance process work?",
      answer:
        "The website outlines three steps: share your requirement, explore suitable options, and get guidance through the next stage. The lender evaluates applications and sets final terms.",
    },
    {
      question: "Which loan services are listed?",
      answer:
        "The services page lists home, car, business, personal, loan against property, loan against securities, gold, machinery, commercial vehicle, home-loan balance transfer, education, SME and MSME, business and equipment finance, working capital, and solar project finance. Availability and terms depend on lender assessment.",
    },
    {
      question: "Who founded Sarathi FinConnect?",
      answer:
        "The About Us page identifies Hitesh D. Makwana as the founder and Designated Partner. It describes his banking and finance background, relevant lending work, leadership roles at housing finance companies, and MBA in Finance, Banking, and Insurance.",
    },
    {
      question: "Where can I follow Sarathi FinConnect?",
      answer: `Follow Sarathi FinConnect on LinkedIn (${socialLinks[0].href}) or Instagram (${socialLinks[1].href}).`,
    },
    {
      question: "Who developed the website?",
      answer: `The website lists its Website Developers as ${["Krunal Rathod", "Arman Mahetar", "Bhavik Vavadiya"].join(", ")}.`,
    },
  ],
};
