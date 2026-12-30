import whopsOperationsPlatform0 from "../assets/images/linkedin-projects/whops-operations-platform/03.jpg";
import weeklyMeetingDashboard0 from "../assets/images/linkedin-projects/weekly-meeting-dashboard/1.png";
import weeklyMeetingDashboard1 from "../assets/images/linkedin-projects/weekly-meeting-dashboard/2.png";
import weeklyMeetingDashboard2 from "../assets/images/linkedin-projects/weekly-meeting-dashboard/3.png";
import employeeKpiPerformance0 from "../assets/images/linkedin-projects/employee-kpi-performance/04.jpg";
import employeeKpiPerformance1 from "../assets/images/linkedin-projects/employee-kpi-performance/01.jpg";
import employeeKpiPerformance2 from "../assets/images/linkedin-projects/employee-kpi-performance/02.jpg";
import chatkoraAiAssistant0 from "../assets/images/linkedin-projects/chatkora-ai-assistant/3.png";
import chatkoraAiAssistant1 from "../assets/images/linkedin-projects/chatkora-ai-assistant/1.png";
import chatkoraAiAssistant2 from "../assets/images/linkedin-projects/chatkora-ai-assistant/2.png";
import hissaFinancialDataEngine0 from "../assets/images/linkedin-projects/hissa-financial-data-engine/01.jpg";
import hissaFinancialDataEngine1 from "../assets/images/linkedin-projects/hissa-financial-data-engine/02.jpg";
import hissaFinancialDataEngine2 from "../assets/images/linkedin-projects/hissa-financial-data-engine/03.jpg";
import hissaFinancialDataEngine3 from "../assets/images/linkedin-projects/hissa-financial-data-engine/04.jpg";
import hissaStockAnalysisDashboard0 from "../assets/images/linkedin-projects/hissa-stock-analysis-dashboard/01.jpg";
import hissaStockAnalysisDashboard1 from "../assets/images/linkedin-projects/hissa-stock-analysis-dashboard/02.jpg";
import hissaStockAnalysisDashboard2 from "../assets/images/linkedin-projects/hissa-stock-analysis-dashboard/03.jpg";
import hissaAcademyLearningPlatform0 from "../assets/images/linkedin-projects/hissa-academy-learning-platform/02.jpg";
import hissaAcademyLearningPlatform1 from "../assets/images/linkedin-projects/hissa-academy-learning-platform/01.jpg";
import hissaAcademyLearningPlatform2 from "../assets/images/linkedin-projects/hissa-academy-learning-platform/03.jpg";
import hissaAcademyLearningPlatform3 from "../assets/images/linkedin-projects/hissa-academy-learning-platform/04.jpg";
import webBasedExaminationSystem0 from "../assets/images/linkedin-projects/web-based-examination-system/03.jpg";
import webBasedExaminationSystem1 from "../assets/images/linkedin-projects/web-based-examination-system/05.jpg";
import webBasedExaminationSystem2 from "../assets/images/linkedin-projects/web-based-examination-system/06.jpg";
import webBasedExaminationSystem3 from "../assets/images/linkedin-projects/web-based-examination-system/02.jpg";
import webBasedExaminationSystem4 from "../assets/images/linkedin-projects/web-based-examination-system/01-redacted.jpg";
import webBasedExaminationSystem5 from "../assets/images/linkedin-projects/web-based-examination-system/04-redacted.jpg";
import webBasedExaminationSystem6 from "../assets/images/linkedin-projects/web-based-examination-system/07.jpg";
import tokoijoEcommerce0 from "../assets/images/linkedin-projects/tokoijo-ecommerce/06.jpg";
import tokoijoEcommerce1 from "../assets/images/linkedin-projects/tokoijo-ecommerce/01.jpg";
import tokoijoEcommerce2 from "../assets/images/linkedin-projects/tokoijo-ecommerce/02.jpg";
import tokoijoEcommerce3 from "../assets/images/linkedin-projects/tokoijo-ecommerce/03.jpg";
import tokoijoEcommerce4 from "../assets/images/linkedin-projects/tokoijo-ecommerce/04.jpg";
import tokoijoEcommerce5 from "../assets/images/linkedin-projects/tokoijo-ecommerce/05.jpg";
import greenEducationInformationSystem0 from "../assets/images/linkedin-projects/green-education-information-system/06.jpg";
import greenEducationInformationSystem1 from "../assets/images/linkedin-projects/green-education-information-system/02-link-preview.jpg";
import greenEducationInformationSystem2 from "../assets/images/linkedin-projects/green-education-information-system/05.jpg";
import greenEducationInformationSystem3 from "../assets/images/linkedin-projects/green-education-information-system/01.jpg";
import greenEducationInformationSystem4 from "../assets/images/linkedin-projects/green-education-information-system/04.jpg";
import greenEducationInformationSystem5 from "../assets/images/linkedin-projects/green-education-information-system/03.jpg";
import adventureOfGozyCat0 from "../assets/images/linkedin-projects/adventure-of-gozy-cat/02.jpg";
import adventureOfGozyCat1 from "../assets/images/linkedin-projects/adventure-of-gozy-cat/01.jpg";

// Explicit imports on purpose: the exam originals 01.jpg and 04.jpg contain student data
// and must never reach the build.
export const projectImages: Record<string, { src: string; caption: string; fit?: "contain" }[]> = {
  "whops-operations-platform": [
    { src: whopsOperationsPlatform0, caption: "Menu sales ranking" },
  ],
  "weekly-meeting-dashboard": [
    { src: weeklyMeetingDashboard0, caption: "Purchasing review cards" },
    { src: weeklyMeetingDashboard1, caption: "Sales projection drill-down" },
    { src: weeklyMeetingDashboard2, caption: "Finance review cards" },
  ],
  "employee-kpi-performance": [
    { src: employeeKpiPerformance0, caption: "Indicator weights by division" },
    { src: employeeKpiPerformance1, caption: "Purchasing performance score" },
    { src: employeeKpiPerformance2, caption: "Indicator drill-down" },
  ],
  "chatkora-ai-assistant": [
    { src: chatkoraAiAssistant0, caption: "ChatKora logo", fit: "contain" },
    { src: chatkoraAiAssistant1, caption: "Recipe lookup in chat" },
    { src: chatkoraAiAssistant2, caption: "New chat screen" },
  ],
  "hissa-financial-data-engine": [
    { src: hissaFinancialDataEngine0, caption: "Filings and pipeline" },
    { src: hissaFinancialDataEngine1, caption: "Financial review" },
    { src: hissaFinancialDataEngine2, caption: "Concept mapping" },
    { src: hissaFinancialDataEngine3, caption: "Data quality" },
  ],
  "hissa-stock-analysis-dashboard": [
    { src: hissaStockAnalysisDashboard0, caption: "Market overview" },
    { src: hissaStockAnalysisDashboard1, caption: "Foreign flow analysis" },
    { src: hissaStockAnalysisDashboard2, caption: "Stock detail" },
  ],
  "hissa-academy-learning-platform": [
    { src: hissaAcademyLearningPlatform0, caption: "Academy landing page" },
    { src: hissaAcademyLearningPlatform1, caption: "Course catalog" },
    { src: hissaAcademyLearningPlatform2, caption: "Course detail" },
    { src: hissaAcademyLearningPlatform3, caption: "Certificate verification" },
  ],
  "web-based-examination-system": [
    { src: webBasedExaminationSystem0, caption: "Question bank preview" },
    { src: webBasedExaminationSystem1, caption: "Login page" },
    { src: webBasedExaminationSystem2, caption: "Question bank management" },
    { src: webBasedExaminationSystem3, caption: "Answer review" },
    { src: webBasedExaminationSystem4, caption: "Exam results, student names hidden" },
    { src: webBasedExaminationSystem5, caption: "Student account management, personal data hidden" },
    { src: webBasedExaminationSystem6, caption: "Student account list" },
  ],
  "tokoijo-ecommerce": [
    { src: tokoijoEcommerce0, caption: "Storefront home" },
    { src: tokoijoEcommerce1, caption: "Product listing" },
    { src: tokoijoEcommerce2, caption: "Add product form" },
    { src: tokoijoEcommerce3, caption: "Seller profile" },
    { src: tokoijoEcommerce4, caption: "Buyer profile" },
    { src: tokoijoEcommerce5, caption: "Onboarding" },
  ],
  "green-education-information-system": [
    { src: greenEducationInformationSystem0, caption: "Landing page" },
    { src: greenEducationInformationSystem1, caption: "Environmental guidance section" },
    { src: greenEducationInformationSystem2, caption: "Article list" },
    { src: greenEducationInformationSystem3, caption: "Article page" },
    { src: greenEducationInformationSystem4, caption: "Report form" },
    { src: greenEducationInformationSystem5, caption: "Admin dashboard" },
  ],
  "adventure-of-gozy-cat": [
    { src: adventureOfGozyCat0, caption: "Title screen" },
    { src: adventureOfGozyCat1, caption: "Project team" },
  ],
};
