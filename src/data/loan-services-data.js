const standardFaqs = [
  {
    question: "How do I compare offers?",
    answer:
      "Compare the annualized cost, total repayment, fees, prepayment terms, and service experience across written lender offers.",
  },
  {
    question: "Are these terms guaranteed?",
    answer:
      "No. This guide is general information. A lender confirms rates, eligibility, fees, and final approval after reviewing your application.",
  },
];

export const featuredServiceOrder = [
  "solar-project-finance",
  "home-loan",
  "loan-against-property",
  "sme-msme-loan",
  "car-loan",
];

export function sortServicesByFeaturedOrder(services) {
  const featuredRank = new Map(
    featuredServiceOrder.map((serviceId, index) => [serviceId, index]),
  );

  return services
    .map((service, index) => ({ service, index }))
    .sort((a, b) => {
      const rankA = featuredRank.get(a.service.id);
      const rankB = featuredRank.get(b.service.id);
      if (rankA !== undefined || rankB !== undefined) {
        if (rankA === undefined) return 1;
        if (rankB === undefined) return -1;
        return rankA - rankB;
      }
      return a.index - b.index;
    })
    .map(({ service }) => service);
}

const serviceRecords = [
  {
    id: "home-loan",
    icon: "Home",
    number: "01",
    name: "Home Loan",
    category: "Property finance",
    rate: "8.5–11% p.a.*",
    tenure: "Up to 20–30 years*",
    intro:
      "Explore finance for a new home, a resale property, construction, or a balance transfer, with guidance at every step.",
    summary: "A considered route to a place of your own.",
    highlights: [
      "Purchase or construction",
      "New or resale property",
      "Balance transfer options",
    ],
    eligibility: [
      "The supplied guide notes a typical age range of 21–65 at loan maturity; lender limits vary.",
      "Salaried employees, self-employed professionals, and business owners may apply.",
      "A credit score around 675+ is cited as a reference only; income, obligations, co-applicants, and property checks also matter.",
    ],
    documents: [
      "Applicant and co-applicant PAN, Aadhaar, or other accepted KYC.",
      "Salaried: recent salary slips, Form 16, and bank statements; self-employed: income-tax returns and financial statements.",
      "Property title, sale agreement, approved plan, and other legal or technical records requested by the lender.",
    ],
    steps: [
      "Submit a home-loan enquiry with applicant and property details.",
      "Share KYC, income, and property documents for lender review.",
      "The lender completes credit assessment plus legal and technical property checks.",
      "Review the sanction terms; disbursement follows lender conditions and transaction milestones.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists rates around 8.5–11% p.a. and tenures up to 20–30 years; current lender terms may differ.",
      "Processing, legal, valuation, and other charges vary by lender and property.",
      "A balance transfer may be worth comparing after accounting for all switching costs.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "car-loan",
    icon: "Car",
    number: "02",
    name: "Car Loan",
    category: "Vehicle finance",
    rate: "8.5–15% p.a.*",
    tenure: "12–84 months*",
    intro:
      "Compare finance for a new or pre-owned car and understand the contribution, repayment, and vehicle checks involved.",
    summary: "Move toward your next car with a clear plan.",
    highlights: [
      "New and used vehicles",
      "Loan share depends on lender",
      "Tenure varies by vehicle and profile",
    ],
    eligibility: [
      "The supplied guide notes a typical age range of 21–65; lender limits vary.",
      "Salaried applicants, professionals, and business owners may be considered.",
      "A credit score around 675+ is a reference only; vehicle age, income, obligations, and valuation affect the offer.",
    ],
    documents: [
      "PAN and accepted identity/address proof.",
      "Salary slips and bank records, or self-employed income-tax and business records.",
      "New-car quotation; used car or refinance may require registration, insurance, ownership, and valuation records.",
    ],
    steps: [
      "Choose a new, used, or refinance requirement and share vehicle details.",
      "Submit KYC and income records with a dealer quotation or existing vehicle papers.",
      "The lender checks applicant credit and may inspect or value the vehicle.",
      "Review the sanction and repayment terms before dealer payment or disbursement.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists rates around 8.5–15% p.a. and tenures of 12–84 months; current lender terms may differ.",
      "Down payment, processing, and documentation charges depend on lender, vehicle, and applicant.",
      "Ask for written prepayment and foreclosure conditions before signing.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "business-loan",
    icon: "Briefcase",
    number: "03",
    name: "Business Loan",
    category: "Business finance",
    rate: "1–2% monthly*",
    tenure: "12–144 months*",
    intro:
      "Explore working-capital or expansion finance, with secured and unsecured options assessed against the business and its plans.",
    summary: "Give a sound business plan room to grow.",
    highlights: [
      "Working capital and expansion",
      "Secured or unsecured options",
      "Structured around business cash flow",
    ],
    eligibility: [
      "The supplied guide notes business vintage of about 2–3 years and promoter age of 25–65 as common references, not rules.",
      "Lenders review turnover, cash flow, profitability, business vintage, and existing obligations.",
      "A credit score around 675+ may be considered; secured and unsecured products use different criteria.",
    ],
    documents: [
      "Promoter KYC and business registration, GST, Udyam, or applicable trade records.",
      "Recent business bank statements, income-tax returns, and financial statements.",
      "Property or collateral records where required for a secured facility.",
    ],
    steps: [
      "Choose secured or unsecured finance and describe the business purpose.",
      "Submit business, promoter, bank, and financial documents.",
      "The lender reviews cash flow, credit, business records, and any proposed collateral.",
      "Review fees, repayment frequency, and security terms before accepting the sanction.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists roughly 1–2% per month for some products; secured options may have longer tenures. Ask how the rate is calculated.",
      "Security or collateral may be required for some offers.",
      "Compare processing fees, repayment frequency, and early repayment terms in writing.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "personal-loan",
    icon: "Wallet",
    number: "04",
    name: "Personal Loan",
    category: "Personal finance",
    rate: "10.5–24% p.a.*",
    tenure: "12–60 months*",
    intro:
      "Understand an unsecured borrowing option for planned expenses, with repayment sized to your income and existing commitments.",
    summary: "A flexible option for life’s planned expenses.",
    highlights: [
      "Typically unsecured",
      "Flexible end use may be available",
      "Fixed instalments subject to lender terms",
    ],
    eligibility: [
      "The supplied guide notes a typical age range of 21–60; lender limits vary.",
      "Salaried and self-employed applicants may be assessed against lender income and work-history rules.",
      "A credit score around 700+ is cited as a reference only; income and existing EMIs also affect the decision.",
    ],
    documents: [
      "PAN and accepted identity/address proof.",
      "Recent bank statements plus salary slips or self-employed income-tax and business records.",
      "Photograph and additional verification documents where requested.",
    ],
    steps: [
      "Share the required amount, purpose, and applicant income details.",
      "Submit KYC and income records for digital or branch verification.",
      "The lender checks credit history, obligations, and repayment capacity.",
      "Review the written offer, charges, and early-repayment policy before accepting.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists rates around 10.5–24% p.a. and tenures of 12–60 months; current lender terms may differ.",
      "Processing fees and applicable taxes should be checked before acceptance.",
      "Prepayment or foreclosure may have conditions or charges under the lender’s policy.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "loan-against-property",
    icon: "Building2",
    number: "05",
    name: "Loan Against Property",
    category: "Property-backed finance",
    rate: "9–14% p.a.*",
    tenure: "Up to 15 years*",
    intro:
      "Learn about borrowing against eligible owned property while retaining ownership, subject to lender valuation and legal checks.",
    summary: "Unlock a property-backed borrowing option.",
    highlights: [
      "Residential or commercial property may qualify",
      "Property valuation and title checks",
      "Use of funds depends on lender policy",
    ],
    eligibility: [
      "The supplied guide notes age around 21–65 and credit score around 675+ as references only.",
      "Income, repayment capacity, property ownership, title, location, and condition are reviewed.",
      "Co-owners may need to participate; final criteria depend on lender policy.",
    ],
    documents: [
      "Applicant KYC and income documents.",
      "Ownership chain, title deeds, and current property tax records.",
      "Business or end-use documents where requested.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists rates around 9–14% p.a. and tenures up to 15 years.",
      "Loan-to-value depends on lender policy and valuation; legal, valuation, and processing charges may apply.",
      "Understand the consequences of default before pledging property.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "loan-against-securities",
    icon: "LineChart",
    number: "06",
    name: "Loan Against Securities",
    category: "Investment-backed finance",
    intro:
      "Review the possibility of borrowing against eligible shares, mutual funds, or other approved securities.",
    summary:
      "Access liquidity without immediately selling eligible investments.",
    highlights: [
      "Eligible holdings depend on lender",
      "Portfolio and market value are monitored",
      "Pledged investments remain subject to terms",
    ],
    eligibility: [
      "Only securities on the lender’s approved list may qualify.",
      "The facility amount can change with market value and lender limits.",
      "Applicant KYC and ownership of the securities must be verified.",
    ],
    documents: [
      "Identity, address, and PAN documents.",
      "Demat or investment holding statements.",
      "Bank and income records as required by the lender.",
    ],
    terms: [
      "Interest, margin, and eligible collateral vary by lender and security.",
      "Market movements may trigger a request for additional collateral or repayment.",
      "Review pledge release and liquidation conditions carefully.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "gold-loan",
    icon: "Coins",
    number: "07",
    name: "Gold Loan",
    category: "Gold-backed finance",
    rate: "9–24% p.a.*",
    tenure: "3–36 months*",
    intro:
      "Understand short-term borrowing secured by eligible gold ornaments, subject to purity assessment and lender policy.",
    summary: "A secured borrowing option backed by eligible gold.",
    highlights: [
      "Gold purity and net weight are assessed",
      "Repayment options vary by lender",
      "Pledged gold is held as security",
    ],
    eligibility: [
      "Applicant identity and ownership requirements apply.",
      "Accepted gold items and purity standards are set by the lender.",
      "The amount is based on the lender’s valuation and applicable limits.",
    ],
    documents: [
      "Valid identity and address proof.",
      "Any ownership or supporting records requested during appraisal.",
      "Bank details for disbursement and repayment.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists rates around 9–24% p.a. and tenures of 3–36 months.",
      "Valuation, loan-to-value, charges, repayment schedule, and auction process vary by lender.",
      "Collect and retain the lender’s appraisal and pledge documentation.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "machinery-loan",
    icon: "Cog",
    number: "08",
    name: "Machinery Loan",
    category: "Equipment finance",
    rate: "From 0.9% monthly*",
    tenure: "12–84 months*",
    intro:
      "Compare financing for eligible new or pre-owned equipment used in manufacturing, services, or business expansion.",
    summary: "Invest in equipment with repayment planned around operations.",
    highlights: [
      "New or eligible used machinery",
      "Asset-backed options may be available",
      "Supplier and equipment checks apply",
    ],
    eligibility: [
      "Business track record and cash flow are assessed.",
      "Equipment type, supplier, useful life, and resale value may be reviewed.",
      "Promoter contribution or collateral depends on lender policy.",
    ],
    documents: [
      "Business KYC, registration, and financial statements.",
      "Supplier quotation, equipment specifications, and purchase details.",
      "Bank statements, GST returns, and tax returns where applicable.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists some rates from around 0.9% monthly and tenures of 12–84 months.",
      "Funding share, rate basis, insurance, valuation, and documentation costs depend on equipment and lender assessment.",
      "Confirm repayment, security, and maintenance obligations before purchase.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "commercial-vehicle-loan",
    icon: "Truck",
    number: "09",
    name: "Commercial Vehicle Loan",
    category: "Fleet finance",
    intro:
      "Explore financing for eligible commercial vehicles, whether you are building a fleet or replacing a working asset.",
    summary: "Keep business journeys moving with the right vehicle finance.",
    highlights: [
      "New and selected used vehicles",
      "Business-use assessment",
      "Vehicle-backed finance may be available",
    ],
    eligibility: [
      "Lenders assess business activity, route or usage, and repayment capacity.",
      "Vehicle age, model, and registration requirements differ by lender.",
      "Owner-operators and businesses may have different documentation needs.",
    ],
    documents: [
      "Applicant and business KYC.",
      "Income, bank statements, and business records.",
      "Vehicle quotation, registration, permits, and insurance details as applicable.",
    ],
    terms: [
      "Rates, down payment, and tenure vary by vehicle and lender.",
      "Processing, hypothecation, and insurance charges should be confirmed.",
      "Ask about repayment flexibility and early settlement conditions.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "home-loan-balance-transfer",
    icon: "Repeat",
    number: "10",
    name: "Home Loan Balance Transfer",
    category: "Loan transfer",
    rate: "Compare offers",
    tenure: "Remaining term based",
    intro:
      "Compare a potential transfer of your existing home loan, weighing any new offer against the total cost of switching.",
    summary:
      "See whether a new lender offer could improve the overall picture.",
    highlights: [
      "Review current outstanding balance",
      "Compare total remaining cost",
      "Top-up availability is lender-specific",
    ],
    eligibility: [
      "Payment history and current outstanding balance are reviewed.",
      "Property title and existing loan records must be verified.",
      "The receiving lender completes a fresh credit and income assessment.",
    ],
    documents: [
      "Current lender statement, repayment history, and loan agreement.",
      "Applicant income and KYC documents.",
      "Property documents and current lender closure or consent records as requested.",
    ],
    terms: [
      "Compare the remaining interest cost against transfer fees and other charges.",
      "Any top-up is subject to separate lender assessment.",
      "Request a written foreclosure statement and transfer schedule before proceeding.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "education-loan",
    icon: "GraduationCap",
    number: "11",
    name: "Education Loan",
    category: "Education finance",
    rate: "9–15% p.a.*",
    tenure: "Up to 10–15 years*",
    intro:
      "Plan financing for tuition, accommodation, books, and other eligible costs while pursuing higher education in India or abroad.",
    summary:
      "Support an education plan with a repayment path built around the course.",
    highlights: [
      "Tuition and eligible study costs",
      "Co-applicant commonly required",
      "Moratorium terms depend on lender and course",
    ],
    eligibility: [
      "Student must meet lender and institution criteria.",
      "A parent, guardian, or eligible family member may be required as co-applicant.",
      "Academic record, admission status, course, and repayment capacity are assessed.",
    ],
    documents: [
      "Student and co-applicant KYC.",
      "Academic records, entrance results, and official admission and fee details.",
      "Co-applicant income records and bank statements.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists rates around 9–15% p.a. and repayment periods up to 10–15 years after any moratorium.",
      "Eligible expenses, security requirements, and disbursement schedule vary by lender.",
      "Tax treatment depends on current law and individual circumstances; confirm with a qualified tax adviser.",
    ],
    steps: [
      "Share the course, institution, study location, and estimated cost.",
      "Submit admission, academic, student, and co-applicant records.",
      "The lender assesses the applicant, co-applicant, course, and any security requirement.",
      "Review the sanction terms and disbursement schedule before accepting.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "sme-msme-loan",
    icon: "Store",
    number: "12",
    name: "SME & MSME Loan",
    category: "Enterprise finance",
    rate: "About 1–1.5% monthly*",
    tenure: "12–84 months*",
    intro:
      "Explore funding for registered small businesses that need to invest in machinery, inventory, diversification, or day-to-day cash flow.",
    summary:
      "Business finance shaped around the next stage of your enterprise.",
    highlights: [
      "Working capital and expansion",
      "Udyam/MSME registration may be relevant",
      "Scheme eligibility varies by lender",
    ],
    eligibility: [
      "Business vintage, turnover, and cash flow are assessed.",
      "Lenders may require GST compliance and valid business registration.",
      "Promoter and business credit histories may be reviewed.",
    ],
    documents: [
      "Promoter KYC and business registration or Udyam certificate.",
      "GST returns and current-account statements where applicable.",
      "Financial statements and income-tax records requested by the lender.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists some products around 1–1.5% monthly and tenures up to 60–84 months.",
      "Collateral, scheme support, charges, and repayment schedules depend on lender assessment.",
      "Confirm the reducing or flat rate basis and total repayment in writing.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "business-equipment-finance",
    icon: "Wrench",
    number: "13",
    name: "Business & Equipment Finance",
    category: "Equipment finance",
    rate: "About 0.9–1.5% monthly*",
    tenure: "12–84 months*",
    intro:
      "Finance eligible tools, equipment, and commercial assets while preserving working capital for normal business operations.",
    summary:
      "Invest in productive assets with repayments planned around business use.",
    highlights: [
      "New equipment and eligible assets",
      "Supplier quotation informs assessment",
      "Asset-backed structures may be available",
    ],
    eligibility: [
      "Business operations and financial stability are reviewed.",
      "The lender may assess equipment utility, supplier, useful life, and resale value.",
      "Promoter contribution or collateral depends on the offer.",
    ],
    documents: [
      "Business KYC and registration documents.",
      "Financial statements, bank records, and applicable tax filings.",
      "Supplier quotation or pro forma invoice with equipment specifications.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists some rates around 0.9–1.5% monthly and tenures of 12–84 months.",
      "Insurance, valuation, processing, and security requirements vary.",
      "Confirm the rate basis, total cost, and vendor-disbursement terms before purchase.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "working-capital-finance",
    icon: "Banknote",
    number: "14",
    name: "Working Capital Finance",
    category: "Cash-flow finance",
    rate: "11–18% p.a.*",
    tenure: "Revolving / short-term*",
    intro:
      "Review cash-credit, overdraft, and invoice-finance options to help manage inventory cycles and receivables.",
    summary: "Keep operating cash flow moving through uneven trade cycles.",
    highlights: [
      "Cash credit and overdraft facilities",
      "Invoice financing may unlock receivables",
      "Limits are reviewed against business activity",
    ],
    eligibility: [
      "Established businesses with verifiable trade activity may be considered.",
      "Turnover, receivables, stock, and repayment history are assessed.",
      "The lender sets renewal frequency, drawing power, and any security.",
    ],
    documents: [
      "Business KYC, incorporation, or partnership records.",
      "Recent financial statements, tax filings, and bank statements.",
      "Stock statements, receivable ageing, and invoices where relevant.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide lists rates around 11–18% p.a. for some facilities; pricing varies by product and security.",
      "Revolving limits may be reviewed or renewed periodically.",
      "Check utilization-based interest, renewal charges, drawing conditions, and invoice recourse terms.",
    ],
    faqs: standardFaqs,
  },
  {
    id: "solar-project-finance",
    icon: "Sun",
    number: "15",
    name: "Solar Project Finance",
    category: "Green energy finance",
    rate: "Lender set*",
    tenure: "12–144 months*",
    intro:
      "Explore finance for residential, commercial, or industrial solar installations and compare the project cost with expected savings.",
    summary: "Make a renewable-energy project easier to plan and fund.",
    highlights: [
      "Residential and business installations",
      "Vendor quotation and site checks",
      "Repayments depend on project and lender",
    ],
    eligibility: [
      "Property or site suitability and applicant profile are assessed.",
      "Required permits and utility-provider rules vary by location.",
      "The lender may require an approved installer and technical proposal.",
    ],
    documents: [
      "Applicant KYC and property or site records.",
      "Recent utility bills and installation quotation.",
      "Technical proposal, vendor details, and business financials where applicable.",
    ],
    terms: [
      "Illustrative reference only: the supplied guide notes tenures up to 144 months; rates and availability are lender-specific.",
      "Project feasibility, vendor approval, insurance, and applicable incentives need separate verification.",
      "Compare total cost and expected savings using conservative assumptions.",
    ],
    faqs: standardFaqs,
  },
];

const suppliedServiceContent = {
  "home-loan": {
    name: "Home Loan",
    rate: "7.40% to 12%",
    tenure: "Up to 30 years",
    intro: "Buying a new or resale home, building on your own plot, or transferring an existing home loan? Sarathi FinConnect helps you compare lender options, understand your down payment and EMI, and prepare your application.\n\nA home loan helps you finance the purchase or construction of a residential property. If you already have a home loan, you can also explore transferring the outstanding balance to another lender. The lender reviews your income, existing obligations, credit history, and property documents before deciding the loan amount and terms.",
    heroDescription: "Planning to buy or build your dream home? Explore suitable home loan options with guidance on down payment, EMIs and the application process.",
    overviewDescription: "A home loan helps you finance the purchase or construction of a residential property. If you already have a home loan, you can also explore transferring the outstanding balance to another lender. The lender reviews your income, existing obligations, credit history, and property documents before deciding the loan amount and terms.",
    shortDescription: "Explore lender options for a new or resale home, construction on your plot, or a home loan balance transfer.",
    summary: "Finance for a home purchase, construction, or balance transfer.",
    highlights: [
      "New Home Purchase — Explore financing for a ready-to-move or under-construction flat or house from a builder.",
      "Resale Home Purchase — Get guidance on financing a previously owned home and preparing the property documents for lender review.",
      "Home Construction — Plan financing to build a home on a residential plot you already own. The lender may release funds in stages as construction progresses.",
      "Home Loan Balance Transfer — Compare a new lender’s offer with your existing loan, including the remaining interest cost, tenure, and switching charges.",
    ],
    eligibility: [
      "Salaried employees buying or building a residential property.",
      "Self-employed professionals and business owners with documented income.",
      "Existing home loan borrowers exploring a balance transfer.",
      "Joint applicants, where permitted under the lender’s co-applicant and property ownership criteria.",
      "The lender considers age, income, existing EMIs, credit history, and the property during its assessment.",
    ],
    documents: [
      "All applicants and co-applicants: PAN, accepted identity and address proof, and recent bank statements.",
      "Salaried applicants: recent salary slips, salary account statements, and Form 16 or income tax returns, as applicable.",
      "Self-employed applicants: income tax returns, financial statements, business registration proof, and business bank statements, as applicable.",
      "New or resale purchase: booking or allotment letter, agreement for sale, title documents, and applicable property approvals.",
      "Home construction: plot ownership documents, approved building plans, construction estimate, and relevant permissions.",
      "Balance transfer: existing sanction letter, loan statement, outstanding balance or foreclosure statement, and list of property documents held by the current lender.",
    ],
    steps: [
      "Share your requirement. Tell us your loan purpose, property location, estimated cost, and expected loan amount.",
      "Prepare your application. We help you identify suitable lender options and organise your income and property documents.",
      "Complete the lender’s assessment. The lender assesses your credit profile and carries out legal and technical checks on the property.",
      "Review and proceed. Review the sanction terms, complete the required formalities, and coordinate disbursement according to the lender’s conditions.",
    ],
    terms: [
      "Down payment and upfront costs: confirm how much you need to contribute and budget separately for stamp duty, registration, and applicable lender charges.",
      "Interest and repayment: check whether the rate is fixed or floating and how a rate change may affect your EMI or tenure.",
      "Property checks and disbursement: confirm when funds will be released and which documents or construction milestones the lender requires.",
      "Prepayment and balance transfer: check the applicable terms and compare total remaining repayment, including switching costs. A lower EMI can come with a longer tenure.",
    ],
    faqs: [
      { question: "Can I enquire before selecting a property?", answer: "Yes. We can help you understand your indicative borrowing range. Final approval depends on the lender’s assessment of your application and the property you choose." },
      { question: "Can I apply jointly with my spouse?", answer: "Yes, subject to the lender’s criteria. The lender will confirm whether both incomes can be considered and how the property ownership should be structured." },
      { question: "Can I get a loan for a resale or under-construction property?", answer: "Both may be considered. The lender reviews the title, applicable approvals, valuation, and construction stage before confirming the disbursement terms." },
      { question: "When is a balance transfer worth considering?", answer: "Compare the new offer with your existing loan over the remaining repayment period. Include processing, legal, valuation, and any other applicable switching costs before deciding." },
      { question: "Who approves and disburses the loan?", answer: "The lending institution decides eligibility, approves the loan, and releases the funds. Sarathi FinConnect assists with lender selection, documentation, and application follow-up." },
    ],
  },
  "loan-against-property": {
    name: "Loan Against Property (LAP)",
    rate: "8.50 to 14",
    tenure: "Up to 15 years",
    intro: "Explore funding for business expansion or other lender-approved needs by mortgaging an eligible residential or commercial property. Sarathi FinConnect helps you compare lender options, understand your borrowing capacity, and prepare your application.\n\nSarathi FinConnect Advisory LLP helps property owners, professionals, and businesses explore mortgage-backed loans through banks and other lenders. We assist with assessing the funding requirement, preparing income and property documents, and coordinating with the lender through sanction and disbursement.\n\nA Loan Against Property is a secured loan where an eligible property you already own is mortgaged to the lender. You retain ownership while the property serves as security. The lender assesses both the property and your ability to repay before deciding how much to lend.",
    heroDescription: "Explore funding for business expansion or other lender-approved needs using an eligible residential or commercial property as security.",
    overviewDescription: "Sarathi FinConnect Advisory LLP helps property owners, professionals, and businesses explore mortgage-backed loans through banks and other lenders. We assist with assessing the funding requirement, preparing income and property documents, and coordinating with the lender through sanction and disbursement.\n\nA Loan Against Property is a secured loan where an eligible property you already own is mortgaged to the lender. You retain ownership while the property serves as security. The lender assesses both the property and your ability to repay before deciding how much to lend.",
    shortDescription: "Explore mortgage-backed funding for business expansion or other lender-approved needs using eligible residential or commercial property.",
    summary: "Funding against eligible residential or commercial property.",
    highlights: [
      "Residential and commercial property — A house, flat, shop, or office may qualify, depending on the lender’s property criteria and checks.",
      "Business and other approved purposes — Funding may be available for business expansion, equipment purchases, or other expenses permitted by the lender.",
      "Loan amount based on valuation and income — The lender considers its assessed property value, the permitted loan-to-value ratio, and your repayment capacity.",
      "Balance transfer and top-up — Existing LAP borrowers may explore switching lenders or seeking additional funding, subject to eligibility and property assessment.",
    ],
    eligibility: [
      "Salaried individuals and self-employed professionals with documented income.",
      "Business owners and eligible firms or companies offering acceptable property as security.",
      "Existing LAP borrowers exploring a balance transfer or top-up.",
      "Joint property owners, subject to the lender’s requirements for consent and participation in the mortgage.",
    ],
    documents: [
      "Applicant and property owners: PAN, accepted identity and address proof, and bank statements as requested.",
      "Salaried applicants: recent salary slips and Form 16 or income tax returns, as applicable.",
      "Self-employed applicants and businesses: income tax returns, financial statements, business bank statements, and registration or entity documents, as applicable.",
      "Property documents: registered sale deed or title deed, previous ownership documents, property tax receipts, and approved building plan or other approvals where applicable.",
      "Existing loan or balance transfer: sanction letter, loan statement, outstanding balance or foreclosure statement, and list of property documents held by the current lender.",
    ],
    steps: [
      "Share your requirement. Tell us the loan purpose, funding amount, property type, location, and any existing mortgage.",
      "Prepare your application. We help you identify lender options and organise the required income and property documents.",
      "Complete the lender’s assessment. The lender reviews repayment capacity and carries out legal checks and property valuation.",
      "Review the sanction terms. Once the lender’s conditions and mortgage formalities are completed, the lender processes disbursement.",
    ],
    terms: [
      "Valuation and loan amount: confirm the lender’s assessed property value and sanctioned amount before planning how you’ll use the funds.",
      "Interest and total cost: review the rate type, reset terms where applicable, EMI, tenure, and all applicable charges.",
      "Prepayment and balance transfer: check part-payment and closure terms. If switching lenders, compare the remaining repayment cost after all switching charges.",
      "Mortgage and repayment obligations: confirm which property is being mortgaged and who must sign. If you default, the lender may enforce its security against the property under the loan agreement and applicable law.",
    ],
    faqs: [
      { question: "Can I use a shop or office as security?", answer: "Eligible commercial properties may be considered. The lender reviews the location, title, permitted use, and valuation." },
      { question: "Does a higher property value automatically mean a higher loan amount?", answer: "The property value is one factor. The lender also considers income or business cash flow, existing EMIs, credit history, and its funding limits." },
      { question: "Can I apply if the property is jointly owned?", answer: "Yes, subject to lender policy. The lender will confirm which owners must consent, sign the mortgage documents, or join the application." },
      { question: "Can I apply if there is already a loan on the property?", answer: "Share your current lender, outstanding amount, and loan type. Depending on eligibility, you may be able to explore a balance transfer or top-up." },
      { question: "Who approves and disburses the loan?", answer: "The lender appraises, sanctions, and disburses the loan. Sarathi FinConnect assists with lender selection, documentation, and follow-up." },
    ],
  },
  "sme-msme-loan": {
    name: "SME & MSME Finance",
    rate: "",
    tenure: "",
    intro: "Get assistance with cash credit, overdraft, and term loans for working capital, machinery purchase, and business expansion. We also help eligible micro and small enterprises explore finance under CGTMSE through participating lenders.\n\nSarathi FinConnect Advisory LLP helps manufacturers, traders, and service businesses assess their funding requirements, prepare loan proposals, and coordinate with banks and other lenders from application through disbursement.\n\nSME and MSME finance helps businesses cover operating expenses and invest in growth. A working capital facility can support recurring needs such as stock purchases and the gap between billing customers and collecting payments. A term loan can fund a specific investment such as machinery or factory expansion.",
    heroDescription: "Explore working capital or term loan support for operations, machinery, and expansion, including eligible CGTMSE finance through participating lenders.",
    overviewDescription: "Sarathi FinConnect Advisory LLP helps manufacturers, traders, and service businesses assess their funding requirements, prepare loan proposals, and coordinate with banks and other lenders from application through disbursement.\n\nSME and MSME finance helps businesses cover operating expenses and invest in growth. A working capital facility can support recurring needs such as stock purchases and the gap between billing customers and collecting payments. A term loan can fund a specific investment such as machinery or factory expansion.",
    shortDescription: "Assistance with cash credit, overdraft, and term loans for working capital, machinery, and business expansion.",
    summary: "Funding for day-to-day operations, machinery, and business expansion.",
    highlights: [
      "Cash Credit (CC) and Overdraft (OD) — Raw materials, inventory, receivables, and other operating expenses permitted by the lender.",
      "Machinery and Equipment Term Loans — Purchase and installation of machinery or equipment, including upgrades that increase production capacity.",
      "New Unit and Expansion Finance — Eligible costs for setting up a new unit or expanding an existing one, including factory shed construction and plant and machinery.",
      "Combined Term Loan and Working Capital — Funding for fixed assets and the operating cash needed to run the unit.",
      "CGTMSE-Backed Finance — Eligible term loans and working capital facilities for qualifying micro and small enterprises through participating lenders.",
    ],
    eligibility: [
      "Proprietorships, partnership firms, LLPs, and companies engaged in manufacturing, trading, or services.",
      "Existing businesses seeking working capital, machinery funding, or expansion finance.",
      "Promoters setting up a new unit, subject to the lender’s assessment of project viability and promoter contribution.",
      "Eligible micro and small enterprises seeking a facility that may qualify for CGTMSE coverage.",
      "Lenders may assess business vintage, turnover, profitability, cash flow, repayment history, existing borrowings, and available security.",
    ],
    documents: [
      "Business and promoter documents: PAN and KYC, entity constitution documents, Udyam registration, GST registration, and relevant licences, as applicable.",
      "Financial and banking records: available financial statements, income tax returns, GST returns, bank statements, and existing loan details.",
      "Working capital proposals: stock and receivables details, ageing of debtors and creditors, turnover projections, and existing limit sanction letters, where applicable.",
      "Term loan and new project proposals: project report, machinery quotations, construction estimates, projected cash flows, and evidence of promoter contribution.",
      "Premises and security documents: ownership or lease documents, project approvals, and title records for any property offered as collateral.",
    ],
    steps: [
      "Share your funding requirement. Tell us about your business, the purpose of finance, and the amount you need.",
      "Prepare the proposal. We help assess the facility type and organise the financial, project, and security documents.",
      "Complete lender appraisal. The lender evaluates repayment capacity, project viability, and security or guarantee eligibility.",
      "Review sanction and disbursement. Confirm the approved terms and complete the documentation required to activate the limit or release funds.",
    ],
    terms: [
      "Security and guarantees: confirm the lender’s requirements for assets financed by the loan, additional collateral, and promoter guarantees.",
      "Working capital conditions: check how stock and receivables affect the amount you can draw, what statements you need to submit, and when the facility is due for renewal.",
      "Term loan conditions: confirm promoter contribution, repayment start date, and the documents or milestones required for each disbursement.",
      "Total cost: review interest, processing and renewal fees, guarantee fees where applicable, and prepayment terms.",
    ],
    faqs: [
      { question: "Can I get a term loan and cash credit together?", answer: "Yes, a lender may consider both in the same proposal. The term loan can cover eligible fixed assets, while cash credit can support the operating cycle." },
      { question: "Can a new business apply without past financial statements?", answer: "New projects may be considered. The lender may review promoter experience, contribution, projected cash flows, quotations, and approvals." },
      { question: "Can I get funding without offering additional property as collateral?", answer: "Eligible micro and small enterprises may be considered for CGTMSE-backed facilities through participating lenders. The lender decides whether to sanction the facility and seek guarantee coverage. Under the hybrid security option, a lender can take collateral for part of the facility and seek coverage for the eligible unsecured portion." },
      { question: "Can I increase or transfer my existing CC or OD limit?", answer: "A lender may consider an enhancement or takeover based on your working capital needs, account conduct, financial performance, and existing sanction terms." },
      { question: "Who approves the loan?", answer: "The lending institution appraises, sanctions, and disburses the facility. Sarathi FinConnect assists with proposal preparation, documentation, and lender follow-up." },
    ],
  },
  "car-loan": {
    name: "Car Loan",
    rate: "",
    tenure: "",
    intro: "Buying a new or used car? Sarathi FinConnect helps you compare lender options, estimate your down payment and EMI, and prepare your car loan application.\n\nSarathi FinConnect Advisory LLP helps you find financing for your next car. We assist with comparing lender offers, preparing documents, and coordinating with the lender from application through disbursement.\n\nA car loan helps you finance the purchase of a new or eligible used car. You generally pay part of the price upfront and repay the financed amount in monthly instalments. The lender determines how much it can finance after reviewing your application and vehicle details.",
    heroDescription: "Buying a new or used car? Compare lender options, estimate your down payment and EMI, and prepare your application with guidance on the process.",
    overviewDescription: "Sarathi FinConnect Advisory LLP helps you find financing for your next car. We assist with comparing lender offers, preparing documents, and coordinating with the lender from application through disbursement.\n\nA car loan helps you finance the purchase of a new or eligible used car. You generally pay part of the price upfront and repay the financed amount in monthly instalments. The lender determines how much it can finance after reviewing your application and vehicle details.",
    shortDescription: "Buying a new or used car? Compare lender options, estimate your down payment and EMI, and prepare your car loan application.",
    summary: "Car financing for new and eligible used cars.",
    highlights: [
      "New Car Loan — Share your dealer’s on-road quotation. We help you compare the proposed loan amount, down payment, EMI, and charges.",
      "Used Car Loan — Share the vehicle’s model, registration year, and agreed price. We help you prepare the documents and understand the lender’s valuation and vehicle-age requirements.",
    ],
    eligibility: [
      "Salaried individuals buying a new or eligible used car.",
      "Self-employed professionals and business owners with documented income.",
      "Joint applicants, where the lender permits a co-applicant.",
      "The lender reviews income, existing EMIs, credit history, and vehicle details before deciding eligibility.",
    ],
    documents: [
      "Applicant and co-applicant: PAN, accepted identity and address proof, and recent bank statements.",
      "Salaried applicants: recent salary slips, salary account statements, and Form 16 or other income proof if requested.",
      "Self-employed applicants: income tax returns, financial statements, and business registration proof as applicable.",
      "New car purchase: dealer’s on-road quotation or pro forma invoice.",
      "Used car purchase: Registration Certificate (RC), insurance details, seller and vehicle information, and valuation or existing finance clearance if requested.",
    ],
    steps: [
      "Share your car details. Tell us the make, model, price, planned down payment, and expected loan amount.",
      "Compare options and prepare documents. We help you review available lender options and organise your application.",
      "Complete lender checks. The lender assesses your application and may inspect or value a used car.",
      "Review the offer and complete disbursement. Confirm the EMI, tenure, charges, and payment conditions before accepting.",
    ],
    terms: [
      "Upfront payment: check what the loan covers and how much you’ll pay toward the vehicle, registration, insurance, and optional add-ons.",
      "Total borrowing cost: compare the annual interest rate, total repayment, processing charges, and any used-car valuation fee.",
      "Early repayment: review any applicable part-payment or foreclosure charges and conditions.",
      "Vehicle documents: for a used car, confirm ownership transfer and the status of any existing loan recorded on the RC. Ask how the lender’s hypothecation will be recorded and removed after repayment.",
    ],
    faqs: [
      { question: "Can I enquire before finalising the car?", answer: "Yes. Share your budget and expected down payment. Once you select a car, the lender can assess the actual quotation or vehicle valuation." },
      { question: "What if the lender values the used car below the agreed price?", answer: "Your down payment may increase because the lender can base its offer on its assessed value. Confirm the eligible loan amount before committing to the purchase." },
      { question: "Can I buy a used car directly from an individual seller?", answer: "This depends on the lender’s policy. Share the seller and vehicle details so we can help identify suitable options and the documents needed for transfer." },
      { question: "Who approves and disburses the car loan?", answer: "The lender decides eligibility, sanctions the loan, and releases the funds. Sarathi FinConnect assists with comparing options, preparing documents, and following up." },
    ],
  },
  "solar-project-finance": {
    name: "Solar Project Finance",
    rate: "8.25% to 9%",
    tenure: "10 to 15 years",
    intro: "Term loan assistance through nationalised banks for captive and non-captive solar power projects.\n\nSarathi FinConnect Advisory LLP helps businesses and solar developers structure their funding requirements, prepare loan proposals, and coordinate with nationalised banks. We support projects that generate electricity for the business’s own use, as well as projects that sell power to distribution companies or private buyers.",
    heroDescription: "Planning a captive or non-captive solar project? Get help structuring your term loan proposal and coordinating with nationalised banks.",
    overviewDescription: "Solar project finance helps businesses and developers fund the setup of a solar power plant. Captive projects generate electricity for the business’s own use. Non-captive projects sell electricity to a distribution company (DISCOM) or a private buyer under a Power Purchase Agreement (PPA).\n\nSarathi FinConnect Advisory LLP helps businesses and solar developers structure their funding requirements, prepare loan proposals, and coordinate with nationalised banks. We support projects that generate electricity for the business’s own use, as well as projects that sell power to distribution companies or private buyers.",
    shortDescription: "Term loan assistance through nationalised banks for captive solar projects and projects selling power to DISCOMs or private buyers.",
    summary: "Term loan assistance for MW-scale captive and non-captive solar projects.",
    highlights: [
      "Captive solar projects — Term loan assistance for businesses setting up solar plants to meet their own electricity needs.",
      "PM-KUSUM Component A — Financing assistance for eligible grid-connected solar power projects that sell electricity to a distribution company (DISCOM).",
      "PM-KUSUM Component C — Financing assistance for eligible agricultural feeder solarisation projects.",
      "Gujarat DREBP — Financing assistance for eligible projects that sell power to a DISCOM under the Distributed Renewable Energy Bilateral Purchase framework.",
      "Third-party solar projects (Private PPA) — Financing assistance for solar developers supplying power to industrial or commercial buyers under a private Power Purchase Agreement (PPA).",
    ],
    eligibility: [
      "Industrial and commercial businesses planning a captive solar power plant.",
      "Solar developers and project entities supplying power to a DISCOM or a private buyer.",
      "Eligible applicants developing projects under PM-KUSUM Components A or C or Gujarat DREBP.",
      "The bank assesses the applicant’s financial profile, promoter contribution, land rights, project approvals, and expected cash flows.",
    ],
    documents: [
      "Applicant and business: KYC and PAN of applicants and promoters, entity registration and constitution documents, and GST registration where applicable.",
      "Financials and promoter contribution: available audited financial statements, income tax returns, bank statements, existing loan details, and proof of promoter contribution.",
      "Land and approvals: ownership records or registered lease deed, land-use approvals where applicable, and grid connectivity or evacuation approvals.",
      "Technical and project cost: Detailed Project Report (DPR), EPC quotation or contract, generation estimates, implementation schedule, and projected cash flows.",
      "Power sale or captive use: Letter of Award or PPA for power sale projects, buyer details for private PPAs, or electricity bills and consumption data for captive projects.",
    ],
    steps: [
      "Assess project cost, promoter contribution, and term loan requirements.",
      "Help prepare the bank proposal and coordinate project documentation, including the Detailed Project Report (DPR), financial projections, land records, PPA, and EPC quotations, as applicable.",
      "Coordinate with the bank during appraisal and follow up on sanction and disbursement requirements.",
    ],
    terms: [
      "Funding and promoter contribution: confirm which project costs the bank will finance and when you need to bring in your contribution.",
      "Repayment and charges: review the interest rate, reset terms, processing fees, tenure, moratorium, and prepayment conditions.",
      "Security and cash flow conditions: check whether the bank requires a mortgage, collateral, guarantees, assignment of PPA receivables, an escrow account, or a Debt Service Reserve Account (DSRA).",
      "Disbursement and commissioning: check the documents and milestones required for each release, along with the agreed commissioning deadline.",
      "Project economics: review generation assumptions, tariff or electricity savings, operating costs, and the buyer’s payment terms where applicable.",
    ],
    faqs: [
      { question: "Do you assist with both captive and non-captive solar projects?", answer: "Yes. We assist businesses setting up solar plants for their own electricity use and developers selling power to a DISCOM or private buyer." },
      { question: "Can you assist with PM-KUSUM, DREBP, and private PPA projects?", answer: "Yes. We help prepare bank proposals for eligible PM-KUSUM Component A and Component C projects, Gujarat DREBP projects, and third-party projects with private PPAs." },
      { question: "Can I enquire while my land approval or PPA is pending?", answer: "Yes. Share your current project status and available documents. We can help identify what the bank may need for appraisal, sanction, or disbursement." },
      { question: "Can the solar plant be set up on leased land?", answer: "Projects on leased land can be considered, subject to the bank’s review of the lease tenure, project rights, and security requirements." },
      { question: "How much funding can I get, and will collateral be required?", answer: "The bank determines the loan amount, promoter contribution, and security requirements after reviewing the project cost, cash flows, and borrower profile." },
      { question: "Who approves and disburses the loan?", answer: "The lending bank appraises, sanctions, and disburses the loan. Sarathi FinConnect assists with proposal preparation, documentation, and follow-up." },
    ],
  },
};

const heroDescriptions = {
  "home-loan": "Planning to buy or build your dream home? Explore suitable home loan options with guidance on down payment, EMIs and the application process.",
  "car-loan": "Compare financing options for a new or eligible used car, with guidance on your down payment, EMI, and lender checks.",
  "business-loan": "Explore business financing for working capital or expansion, with options assessed against your business and its plans.",
  "personal-loan": "Considering finance for a planned expense? Explore an unsecured borrowing option assessed against your income and existing commitments.",
  "loan-against-property": "Explore mortgage-backed funding using an eligible property you own, subject to lender valuation and legal checks.",
  "loan-against-securities": "Explore borrowing against eligible shares, mutual funds, or other approved securities while keeping lender terms in view.",
  "gold-loan": "Explore short-term borrowing secured by eligible gold ornaments, subject to purity assessment and lender policy.",
  "machinery-loan": "Planning to purchase or upgrade equipment? Explore finance for eligible new or pre-owned machinery used by your business.",
  "commercial-vehicle-loan": "Explore financing for an eligible commercial vehicle, whether you are building a fleet or replacing a working asset.",
  "home-loan-balance-transfer": "Considering a switch for your existing home loan? Compare a new lender’s offer with the total cost of transferring.",
  "education-loan": "Planning higher education in India or abroad? Explore financing for tuition and other eligible study costs.",
  "sme-msme-loan": "Explore working capital or term loan support for business operations, machinery, and expansion.",
  "business-equipment-finance": "Explore finance for eligible tools, equipment, and commercial assets while considering your business’s operating needs.",
  "working-capital-finance": "Explore cash-credit, overdraft, and invoice-finance options for managing inventory cycles and receivables.",
  "solar-project-finance": "Explore term loan assistance for captive and non-captive solar projects.",
};

export const loanServices = serviceRecords.map((service) => ({
  ...service,
  ...(suppliedServiceContent[service.id] || {}),
  heroDescription:
    suppliedServiceContent[service.id]?.heroDescription ||
    heroDescriptions[service.id],
  overviewDescription:
    suppliedServiceContent[service.id]?.overviewDescription || service.intro,
}));

// home loan -> https://unsplash.com/photos/two-men-shaking-hands-over-a-house-model-and-keys-69K2AGQc_Yw
