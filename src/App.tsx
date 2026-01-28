import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// New Service Pages
import MergerAmalgamation from "./pages/services/MergerAmalgamation";
import Demerger from "./pages/services/Demerger";
import ReductionOfCapital from "./pages/services/ReductionOfCapital";
import TaxationAdvisory from "./pages/services/TaxationAdvisory";
import TransactionAdvisory from "./pages/services/TransactionAdvisory";
import ForeignDirectInvestment from "./pages/services/ForeignDirectInvestment";
import Takeovers from "./pages/services/Takeovers";
import CapitalRestructuring from "./pages/services/CapitalRestructuring";
import BuybackOfShares from "./pages/services/BuybackOfShares";
import Delisting from "./pages/services/Delisting";
import OverseasDirectInvestment from "./pages/services/OverseasDirectInvestment";
import PreferentialAllotmentPrivatePlacement from "./pages/services/PreferentialAllotmentPrivatePlacement";
import AdrGdrFccbEcb from "./pages/services/AdrGdrFccbEcb";
import PublicIssueRightsIssue from "./pages/services/PublicIssueRightsIssue";
import SebiRegulationsAdvisory from "./pages/services/SebiRegulationsAdvisory";
import ForeignExchangeLawsFema from "./pages/services/ForeignExchangeLawsFema";
import SebiNoticesAppealsSat from "./pages/services/SebiNoticesAppealsSat";
import CompoundingOfOffences from "./pages/services/CompoundingOfOffences";
import IncomeTaxLitigations from "./pages/services/IncomeTaxLitigations";
import ForensicAudit from "./pages/services/ForensicAudit";
import ListedCompanyCompliances from "./pages/services/ListedCompanyCompliances";
import UnlistedCompanyCompliances from "./pages/services/UnlistedCompanyCompliances";
import NbfcCompliance from "./pages/services/NbfcCompliance";
import DueDiligenceCompliance from "./pages/services/DueDiligenceCompliance";
import SlumpSale from "./pages/services/SlumpSale";

// Service Category Pages
import AdvisoryLegal from "./pages/AdvisoryLegal";
import Compliance from "./pages/Compliance";
import MAServices from "./pages/MAServices";
import FundraisingInvestment from "./pages/FundraisingInvestment";
import CorporateRestructuring from "./pages/CorporateRestructuring";

// Other Services Category Pages
import AccountingTaxation from "./pages/AccountingTaxation";
import ListingServices from "./pages/ListingServices";
import InsolvencyServices from "./pages/InsolvencyServices";
import RevivalOfCompanies from "./pages/RevivalOfCompanies";
import StartupServices from "./pages/StartupServices";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Service Category Pages */}
          <Route path="/advisory-legal" element={<AdvisoryLegal />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/ma-services" element={<MAServices />} />
          <Route path="/fundraising-investment" element={<FundraisingInvestment />} />
          <Route path="/corporate-restructuring" element={<CorporateRestructuring />} />
          
          {/* Other Services Category Pages */}
          <Route path="/accounting-taxation" element={<AccountingTaxation />} />
          <Route path="/listing-services" element={<ListingServices />} />
          <Route path="/insolvency-services" element={<InsolvencyServices />} />
          <Route path="/revival-of-companies" element={<RevivalOfCompanies />} />
          <Route path="/startup-services" element={<StartupServices />} />
          
          {/* Corporate Restructuring Services */}
          <Route path="/services/merger-amalgamation" element={<MergerAmalgamation />} />
          <Route path="/services/demerger" element={<Demerger />} />
          <Route path="/services/reduction-of-capital" element={<ReductionOfCapital />} />
          <Route path="/services/capital-restructuring" element={<CapitalRestructuring />} />
          <Route path="/services/buyback-of-shares" element={<BuybackOfShares />} />
          <Route path="/services/delisting" element={<Delisting />} />
          
          {/* Fundraising & Investment Services */}
          <Route path="/services/foreign-direct-investment" element={<ForeignDirectInvestment />} />
          <Route path="/services/overseas-direct-investment" element={<OverseasDirectInvestment />} />
          <Route path="/services/preferential-allotment-private-placement" element={<PreferentialAllotmentPrivatePlacement />} />
          <Route path="/services/adr-gdr-fccb-ecb" element={<AdrGdrFccbEcb />} />
          <Route path="/services/public-issue-rights-issue" element={<PublicIssueRightsIssue />} />
          
          {/* Advisory and Legal Services */}
          <Route path="/services/taxation-advisory" element={<TaxationAdvisory />} />
          <Route path="/services/transaction-advisory" element={<TransactionAdvisory />} />
          <Route path="/services/sebi-regulations-advisory" element={<SebiRegulationsAdvisory />} />
          <Route path="/services/foreign-exchange-laws-fema" element={<ForeignExchangeLawsFema />} />
          <Route path="/services/sebi-notices-appeals-sat" element={<SebiNoticesAppealsSat />} />
          <Route path="/services/compounding-of-offences" element={<CompoundingOfOffences />} />
          <Route path="/services/income-tax-litigations" element={<IncomeTaxLitigations />} />
          <Route path="/services/forensic-audit" element={<ForensicAudit />} />
          
          {/* Compliance Services */}
          <Route path="/services/listed-company-compliances" element={<ListedCompanyCompliances />} />
          <Route path="/services/unlisted-company-compliances" element={<UnlistedCompanyCompliances />} />
          <Route path="/services/nbfc-compliance" element={<NbfcCompliance />} />
          <Route path="/services/due-diligence-compliance" element={<DueDiligenceCompliance />} />
          
          {/* M&A Services */}
          <Route path="/services/takeovers" element={<Takeovers />} />
          <Route path="/services/slump-sale" element={<SlumpSale />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
