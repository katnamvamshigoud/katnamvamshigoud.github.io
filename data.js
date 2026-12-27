// Verified 90-Day Financial Crime Learning Journey catalogue (LinkedIn audit, 2026-12-26)
const JOURNEY_DAYS = [
 {
  "day": 1,
  "title": "What Is Financial Crime?",
  "category": "Foundations & Risk"
 },
 {
  "day": 2,
  "title": "If Criminals Already Have Money... Why Do They Need to Launder It?",
  "category": "Foundations & Risk"
 },
 {
  "day": 3,
  "title": "The 3 Stages of Money Laundering — The Journey of \"Dirty\" Money",
  "category": "Foundations & Risk"
 },
 {
  "day": 4,
  "title": "Red Flags: The First Signs That Make An AML Analyst Look Twice",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 5,
  "title": "Customer Due Diligence (CDD): Why Know Your Customer Isn't Just A Formality",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 6,
  "title": "Enhanced Due Diligence (EDD): Why Some Customers Need An Extra Level of Review",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 7,
  "title": "PEPs: Why Do Some Customers Require Extra Scrutiny?",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 8,
  "title": "Sanctions Screening: What Happens When A Name Matches?",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 9,
  "title": "False Positive or True Match? — The Decision That Matters",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 10,
  "title": "Transaction Monitoring: Why Do Banks Review Some Transactions?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 11,
  "title": "Structuring (Smurfing): Why Criminals Split Large Amounts Into Smaller Transactions",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 12,
  "title": "Red Flags in Transaction Monitoring: Seeing The Pattern Before The Risk",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 13,
  "title": "Source of Funds (SOF): Why Do Banks Ask \"Where Did This Money Come From?\"",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 14,
  "title": "Source of Wealth (SOW): It's Not About This Transaction… It's About The Bigger Picture",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 15,
  "title": "Enhanced Due Diligence (EDD): Why Some Customers Require Extra Review",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 16,
  "title": "PEPs: Why Do Banks Ask About Your Public Role?",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 17,
  "title": "Adverse Media Screening: Why Public Information Matters in AML",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 18,
  "title": "Suspicious Activity Reports (SARs): When Does an Alert Become a Report?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 19,
  "title": "False Positives in AML: Why Not Every Alert Is Suspicious",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 20,
  "title": "Case Management in AML: It's Not Just Closing a Case",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 21,
  "title": "Customer Risk Rating: How Do Banks Decide Who Needs More Scrutiny?",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 22,
  "title": "Ongoing Customer Monitoring: KYC Doesn't End At Onboarding",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 23,
  "title": "Source of Funds: Where Did the Money Come From?",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 24,
  "title": "Source of Wealth: How Did the Customer Build Their Wealth?",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 25,
  "title": "Putting The Pieces Together: The Power of Customer Profiling",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 26,
  "title": "Customer Risk Assessment: Does The Risk Rating Still Make Sense?",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 27,
  "title": "When Customer Activity Changes: When Do You Look Deeper?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 28,
  "title": "From Unusual Activity to Analysis: Think Beyond the Alert",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 29,
  "title": "Risk Indicators In Transaction Behaviour: Look Beyond The Numbers",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 30,
  "title": "From Signals to Story: Why Context Matters",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 31,
  "title": "Customer Profile vs Transaction Behaviour: Do They Match?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 32,
  "title": "When Customer Behaviour Changes, Should Risk Change Too?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 33,
  "title": "When Risk Indicators Evolve, Should Analysis Evolve Too?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 34,
  "title": "From Risk Indicator to Risk-Based Decision",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 35,
  "title": "Great Analysis Isn't Enough — Can You Defend Your Decision?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 36,
  "title": "Good Analysis Needs a Strong Narrative",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 37,
  "title": "Good Analysis Needs Good Review",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 38,
  "title": "The Real Problem Isn't Always What You See — It's What's Missing",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 39,
  "title": "Don't Just Find Gaps — Turn Them Into The Right Questions",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 40,
  "title": "Don't Just Find An Answer — Validate It",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 41,
  "title": "Evidence Doesn't Make The Decision — The Analysis Does",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 42,
  "title": "A Strong Investigation Needs a Strong Rationale",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 43,
  "title": "Good Investigations Need Clear Documentation",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 44,
  "title": "Consistency Is What Makes Good Investigations Repeatable",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 45,
  "title": "The Best Investigators Don't Just Find Answers — They Ask Better Questions",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 46,
  "title": "Ask Better Questions: A Practical Investigation Framework",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 47,
  "title": "One Transaction May Look Normal — The Pattern May Tell A Different Story",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 48,
  "title": "A Pattern Is Not Enough — Context Tells You How To Read It",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 49,
  "title": "Information Gaps: What Do You Still Need To Know?",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 50,
  "title": "Customer Risk Profiles",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 51,
  "title": "Risk-Based Approach",
  "category": "Foundations & Risk"
 },
 {
  "day": 52,
  "title": "Financial Crime Risk",
  "category": "Foundations & Risk"
 },
 {
  "day": 53,
  "title": "AML Risk",
  "category": "Foundations & Risk"
 },
 {
  "day": 54,
  "title": "Fraud Risk",
  "category": "Foundations & Risk"
 },
 {
  "day": 55,
  "title": "Customer Onboarding",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 56,
  "title": "KYC Verification",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 57,
  "title": "Customer Due Diligence (CDD)",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 58,
  "title": "Periodic KYC Reviews",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 59,
  "title": "Ongoing Monitoring",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 60,
  "title": "Customer Risk Rating",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 61,
  "title": "Adverse Media Screening",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 62,
  "title": "Beneficial Ownership",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 63,
  "title": "Source of Funds vs Source of Wealth",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 64,
  "title": "Enhanced Due Diligence (EDD)",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 65,
  "title": "Politically Exposed Persons (PEPs)",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 66,
  "title": "Sanctions Screening",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 67,
  "title": "Sanctions Evasion",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 68,
  "title": "Terrorist Financing",
  "category": "Screening, PEPs & Sanctions"
 },
 {
  "day": 69,
  "title": "Money Laundering — Three Stages",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 70,
  "title": "Placement",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 71,
  "title": "Layering",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 72,
  "title": "Smurfing/Structuring",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 73,
  "title": "Shell Companies",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 74,
  "title": "Trade-Based Money Laundering",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 75,
  "title": "Crypto & Financial Crime",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 76,
  "title": "Payment Fraud",
  "category": "Fraud & Payments"
 },
 {
  "day": 77,
  "title": "Chargebacks & Payment Disputes",
  "category": "Fraud & Payments"
 },
 {
  "day": 78,
  "title": "Friendly Fraud",
  "category": "Fraud & Payments"
 },
 {
  "day": 79,
  "title": "First-Party Fraud",
  "category": "Fraud & Payments"
 },
 {
  "day": 80,
  "title": "Insider Threats",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 81,
  "title": "How Fraudsters Bypass Verification",
  "category": "Money Laundering Typologies"
 },
 {
  "day": 82,
  "title": "Why KYC Is More Than ID Verification",
  "category": "KYC/CDD/EDD & Customer Risk"
 },
 {
  "day": 83,
  "title": "Transaction Monitoring vs Customer Monitoring",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 84,
  "title": "Escalations",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 85,
  "title": "Common Mistakes in Financial Crime Operations",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 86,
  "title": "How to Write a Strong Case Narrative",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 87,
  "title": "What Regulators Expect",
  "category": "Monitoring, Escalation & Analyst Craft"
 },
 {
  "day": 88,
  "title": "AI in Financial Crime",
  "category": "AI & Future"
 },
 {
  "day": 89,
  "title": "Future of Financial Crime",
  "category": "AI & Future"
 },
 {
  "day": 90,
  "title": "Why Financial Crime Matters",
  "category": "Foundations & Risk"
 }
];
