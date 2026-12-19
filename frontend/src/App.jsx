import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate, useParams } from "react-router-dom";

// ================= Layout Components =================
import { Navbar } from "./components/Navbar";
import Footer from './components/Footer';
import Announcement from './components/Announcement';
import ScrollToTop from "./components/ScrollToTop";

// ================= Page Components =================
import { Landing } from './pages/Landing';
import { About } from './pages/About';
import { People } from './pages/People';
const Research = React.lazy(() => import('./pages/Research'));
const ResearchAgenda = React.lazy(() => import('./pages/ResearchAgenda'));
import { Programmes } from './pages/Programmes';
import { Projects } from './pages/Projects';
import ExploreUS from './pages/ExploreUs';
import ContactUs from './pages/ContactUs';
import { Work } from './pages/Work';
import { FellowShip } from './components/FellowShip/FellowShip';
import FellowForm from './components/FellowShip/FellowForm';
import FellowshipTrackPage from './pages/FellowshipTrackPage';
import FellowshipTrackFormPage from './pages/FellowshipTrackFormPage';
import { SocialImpactFellowshipForm } from './pages/SocialImpactFellowshipForm';
import Error404 from './pages/Error';
import { EntrepreneurIndex } from './pages/EntrepreneurIndex';
import { Journey } from './pages/Journey';
import { SocialInnovationJourney } from './pages/SocialInnovationJourney';
import ExpressInterest from './pages/ExpressInterest';
import IdeathonLanding from './pages/IdeathonLanding';
import DesignTextile from "./pages/ideathon/DesignTextile";
import DesignTextileApply from "./pages/ideathon/DesignTextileApply";
import DesignTextileRegulations from "./pages/ideathon/DesignTextileRegulations";

import EngineeringComputing from "./pages/ideathon/EngineeringComputing";
import EngineeringComputingApply from "./pages/ideathon/EngineeringComputingApply";
import EngineeringComputingRegulations from "./pages/ideathon/EngineeringComputingRegulations";
import MechanicalSystems from "./pages/ideathon/MechanicalSystems";
import MechanicalSystemsApply from "./pages/ideathon/MechanicalSystemsApply";
import MechanicalSystemsRegulations from "./pages/ideathon/MechanicalSystemsRegulations";
import CivilEngineering from "./pages/ideathon/CivilEngineering";
import CivilEngineeringApply from "./pages/ideathon/CivilEngineeringApply";
import CivilEngineeringRegulations from "./pages/ideathon/CivilEngineeringRegulations";
import Kclas from "./pages/ideathon/Kclas";
import KclasApply from "./pages/ideathon/KclasApply";
import KclasRegulations from "./pages/ideathon/KclasRegulations";

import Quiz from "./pages/Quiz";
import HostelHackathon from './pages/HostelHackathon';
import TheEngineersFrame from './pages/TheEngineersFrame';
import IntakeA from './pages/IntakeA';
import ReactForChange from './pages/ReactForChange';
import Conference from './pages/Conference';

import GuruPurnima from './pages/GuruPurnima';
import GuruPurnimaMentors from './pages/GuruPurnimaMentors';

import ArfProgramme from './pages/ArfProgramme';
import PblAttendance from './pages/PblAttendance';
import ExpressionOfInterest from './pages/ExpressionOfInterest';
import ExpressionOfInterestUg from './pages/ExpressionOfInterestUg';
import RegisterInterest from './pages/RegisterInterest';
import AquabyteConnect from './pages/AquabyteConnect';
import SocialWorkEoi from './pages/SocialWorkEoi';
import InternshipInterest from './pages/InternshipInterest';
import FellowshipAttendance from './pages/FellowshipAttendance';


// ================= Work Role Components =================
import { WorkForm } from './components/WorkCom/WorkForm';
import { SocialInfo } from './components/WorkCom/SocialInfo';
import { MarketInfo } from './components/WorkCom/MarketInfo';
import { MarketForm } from './components/WorkCom/MarketForm';
import { MechInfo } from './components/WorkCom/MechInfo';
import { ElecInfo } from './components/WorkCom/ElecInfo';
import { MechForm } from './components/WorkCom/MechForm';
import { ElecForm } from './components/WorkCom/ElecForm';
import { TextileInfo } from './components/WorkCom/TextileInfo';
import { TextileForm } from './components/WorkCom/TextileForm';
import { BiotechInfo } from './components/WorkCom/BiotechInfo';
import { BiotechForm } from './components/WorkCom/BiotechForm';
import { CSInfo } from './components/WorkCom/CSInfo';
import { CSForm } from './components/WorkCom/CSForm';
import { AdvisorInfo } from './components/WorkCom/AdvisorInfo';
import { AdviForm } from './components/WorkCom/AdvisorForm';
import { LeadInfo } from './components/WorkCom/LeadInfo';
import { LeadForm } from './components/WorkCom/LeadForm';
import { EventManagerInfo } from './components/WorkCom/EventManagerInfo';
import { EventManagerForm } from './components/WorkCom/EventManagerForm';
import { WebDeveloperInfo } from './components/WorkCom/WebDeveloperInfo';
import { WebDeveloperForm } from './components/WorkCom/WebDeveloperForm';
import { ResearchInternInfo } from './components/WorkCom/ResearchInternInfo';
import { ResearchInternForm } from './components/WorkCom/ResearchInternForm';
import { InternshipInfo } from './components/WorkCom/InternshipInfo';
import { InternshipForm } from './components/WorkCom/InternshipForm';
import { InterestInfo } from './components/WorkCom/InterestInfo';
import { InterestForm } from './components/WorkCom/InterestForm';
import { RoleInfo } from './components/WorkCom/RoleInfo';
import { RoleForm } from './components/WorkCom/RoleForm';
import { ROLE_PROFILES } from './components/WorkCom/roleProfiles';

// ================= Project Specific =================
import { CardioGuard } from './pages/projects/CardioGuard';
import { BioPod } from './pages/projects/BioPod';
import WorkplaceLogin from './pages/WorkplaceLogin';
import WorkplaceRegister from './pages/WorkplaceRegister';
import WorkplaceUserDashboard from './pages/WorkplaceUserDashboard';
import AdminWorkplaceLayout from './layouts/AdminWorkplaceLayout';
import UserWorkplaceLayout from './layouts/UserWorkplaceLayout';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminUsersLayout from './layouts/AdminUsersLayout';
import AdminActiveUsersPage from './pages/admin/AdminActiveUsersPage';
import AdminODPage from './pages/admin/AdminODPage';
import AdminProjectsPage from './pages/admin/AdminProjectsPage';
import AdminInterestPage from './pages/admin/AdminInterestPage';
import AdminVisitorsPage from './pages/admin/AdminVisitorsPage';
import AdminSocialEoiPage from './pages/admin/AdminSocialEoiPage';
import AdminInternshipPage from './pages/admin/AdminInternshipPage';
import AdminProfileRequestsPage from './pages/admin/AdminProfileRequestsPage';
import AdminProgrammeGuard from './components/programmes/AdminProgrammeGuard';
import ProgrammeAdmin from './components/programmes/ProgrammeAdmin';
import { ToastProvider } from './components/programmes/Toast';
import AdminWorkplaceRolesPage from './pages/admin/AdminWorkplaceRolesPage';
import AdminAdminsPage from './pages/admin/AdminAdminsPage';
import OdHubPage from './pages/workplace/OdHubPage';
import OdApplyPage from './pages/workplace/OdApplyPage';
import RiskMLayout from './riskm/RiskMLayout';
import RiskMMySubmissions from './riskm/pages/RiskMMySubmissions';
import RiskMAdmin from './riskm/pages/RiskMAdmin';
import RiskMViewPage from './riskm/pages/RiskMViewPage';
import RiskMNewSubmission from './riskm/pages/RiskMNewSubmission';

const KhyoraMain = React.lazy(() => import('./pages/projects/KhyoraMain'));
const ShrimpFeederMain = React.lazy(() => import('./pages/projects/ShrimpFeederMain'));
const FlowSyncMain = React.lazy(() => import('./pages/projects/FlowSyncMain'));
const VRSimulatorMain = React.lazy(() => import('./pages/projects/VRSimulatorMain'));
const TherbelMain = React.lazy(() => import('./pages/projects/TherbelMain'));
const RetinoVRMain = React.lazy(() => import('./pages/projects/RetinoVRMain'));
const GreenLoopMain = React.lazy(() => import('./pages/projects/GreenLoopMain'));

// =====================================================
// AppContent handles conditional layout rendering
// =====================================================
/** Programme pages moved from /fellowship/:slug to /programmes/:slug (docs/website-standards.md, section 5). */
function FellowshipToProgrammesRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/programmes/${encodeURIComponent(String(slug || '').trim())}`} replace />;
}

function FellowshipFormLegacyRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/fellowship/${encodeURIComponent(String(slug || '').trim())}/forms`} replace />;
}

function StandaloneProject({ children }) {
  return <React.Suspense fallback={null}>{children}</React.Suspense>;
}

function AppContent() {
  const location = useLocation();
  const isKhyoraPage = location.pathname.startsWith('/projects/khyora');
  const isShrimpFeederPage = location.pathname === '/projects/shrimpfeeder';
  const isCardioGuardPage = location.pathname === '/projects/cardioguard';
  const isBioPodPage = location.pathname.startsWith('/projects/biopod');
  const isFlowSyncPage = location.pathname.startsWith('/projects/flowsync');
  const isVRSimulatorPage = location.pathname === '/projects/vrsimulator';
  const isTherbelPage = location.pathname === '/projects/therbel';
  const isRetinoVRPage = location.pathname.toLowerCase().startsWith('/projects/retinovr');
  const isGreenLoopPage = /^\/(?:projects\/)?green-loop-batteries\/?$/i.test(location.pathname);
  const isWorkplace = location.pathname.startsWith('/workplace');
  const isIdeathonPage = location.pathname.startsWith('/ideathon');
  const isQuizPage = location.pathname === '/quiz';
  const isHostelHackathonPage = location.pathname === '/hostel-hackathon';
  const isTheEngineersFramePage = location.pathname === '/the-engineers-frame';
  const isIntakeAPage = location.pathname === '/intake/a';
  const isReactForChangePage = /^\/reactforchange\/?$/i.test(location.pathname);
  const isConferencePage = /^\/conference\/?$/i.test(location.pathname);
  const isPblAttendancePage = location.pathname === '/pblattendance';
  const isExpressionOfInterestPage = /^\/expression-of-interest(?:-ug)?\/?$/i.test(location.pathname);
  const isRegisterInterestPage = /^\/register-interest\/?$/i.test(location.pathname);
  const isAquabyteConnectPage = /^\/aquabyte-connect\/?$/i.test(location.pathname);
  const isInternshipPage = /^\/internships-ki\/?$/i.test(location.pathname);
  const isStudentWorkspacePage = location.pathname.startsWith('/student-workspace') || location.pathname.startsWith('/fellowship-attendance') || location.pathname.startsWith('/fellowshipattendance');

  return (
    <>
      <ScrollToTop />

      {/* Hide Navbar on standalone project pages and workplace (includes admin sidebar) */}
      {!isReactForChangePage && !isConferencePage && !isKhyoraPage && !isShrimpFeederPage && !isCardioGuardPage && !isBioPodPage && !isFlowSyncPage && !isVRSimulatorPage && !isTherbelPage && !isRetinoVRPage && !isGreenLoopPage && !isWorkplace && !isIdeathonPage && !isQuizPage && !isHostelHackathonPage && !isTheEngineersFramePage && !isIntakeAPage && !isPblAttendancePage && !isExpressionOfInterestPage && !isStudentWorkspacePage && !isRegisterInterestPage && !isAquabyteConnectPage && !isInternshipPage && <Navbar />}

      <Routes>


        {/* ================= Main Routes ================= */}
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/research" element={<React.Suspense fallback={null}><Research /></React.Suspense>} />
        <Route path="/research/:code" element={<React.Suspense fallback={null}><ResearchAgenda /></React.Suspense>} />
        <Route path="/people" element={<People />} />
        <Route path="/programme" element={<Navigate to="/programmes" replace />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/programmes/:slug" element={<FellowshipTrackPage />} />
        <Route path="/programme/:slug" element={<Navigate to="/programmes" replace />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/explore-us" element={<ExploreUS />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/hostel-hackathon" element={<HostelHackathon />} />
        <Route path="/the-engineers-frame" element={<TheEngineersFrame />} />
        <Route path="/intake/a" element={<IntakeA />} />
        <Route path="/reactforchange" element={<ReactForChange />} />
        <Route path="/conference" element={<Conference />} />
        <Route path="/guru-purnima" element={<GuruPurnima />} />
        <Route path="/guru-purnima26" element={<GuruPurnimaMentors />} />
        <Route path="/ideathon" element={<IdeathonLanding />} />
        <Route path="/ideathon/design-textile" element={<DesignTextile />} />
        <Route path="/ideathon/design-textile/apply" element={<DesignTextileApply />} />
        <Route path="/ideathon/design-textile/regulations" element={<DesignTextileRegulations />} />
        <Route path="/ideathon/engineering-computing" element={<EngineeringComputing />} />
        <Route path="/ideathon/engineering-computing/apply" element={<EngineeringComputingApply />} />
        <Route path="/ideathon/engineering-computing/regulations" element={<EngineeringComputingRegulations />} />
        <Route path="/ideathon/mechanical-systems" element={<MechanicalSystems />} />
        <Route path="/ideathon/mechanical-systems/apply" element={<MechanicalSystemsApply />} />
        <Route path="/ideathon/mechanical-systems/regulations" element={<MechanicalSystemsRegulations />} />
        <Route path="/ideathon/civil-engineering" element={<CivilEngineering />} />
        <Route path="/ideathon/civil-engineering/apply" element={<CivilEngineeringApply />} />
        <Route path="/ideathon/civil-engineering/regulations" element={<CivilEngineeringRegulations />} />
        <Route path="/ideathon/kclas" element={<Kclas />} />
        <Route path="/ideathon/kclas/apply" element={<KclasApply />} />
        <Route path="/ideathon/kclas/regulations" element={<KclasRegulations />} />
        <Route path="/announcements" element={<Announcement />} />
        <Route path="/work" element={<Work />} />
        <Route path="/entrepreneur-index" element={<EntrepreneurIndex />} />
        <Route path="/programmes/social-entrepreneurship-journey" element={<Journey />} />
        <Route path="/programmes/social-innovation-journey" element={<SocialInnovationJourney />} />
        <Route path="/programmes/arf" element={<ArfProgramme />} />
        <Route path="/pblattendance" element={<PblAttendance />} />
        <Route path="/expression-of-interest" element={<ExpressionOfInterest />} />
        <Route path="/expression-of-interest-ug" element={<ExpressionOfInterestUg />} />
        <Route path="/register-interest" element={<RegisterInterest />} />
        <Route path="/aquabyte-connect" element={<AquabyteConnect />} />
        <Route path="/expression-of-interest-social-work" element={<SocialWorkEoi />} />
        <Route path="/internships-ki" element={<InternshipInterest />} />
        <Route path="/student-workspace" element={<FellowshipAttendance />} />
        <Route path="/fellowship-attendance" element={<Navigate to="/student-workspace" replace />} />
        <Route path="/fellowshipattendance" element={<Navigate to="/student-workspace" replace />} />
        <Route path="/journey" element={<Navigate to="/programmes/social-entrepreneurship-journey" replace />} />
        <Route path="/enterpernur-index" element={<Navigate to="/entrepreneur-index" replace />} />

        <Route path="/admin/programmes" element={<Navigate to="/workplace/admin/programmes" replace />} />

        {/* ================= Fellowship Routes ================= */}
        <Route
          path="/fellowship/venture-fellowship/forms"
          element={<Navigate to="/programmes" replace />}
        />
        <Route path="/fellowship/venture-fellowship" element={<Navigate to="/programmes" replace />} />
        <Route path="/fellowship/:slug/forms" element={<FellowshipTrackFormPage />} />
        <Route path="/fellowship/:slug/form" element={<FellowshipFormLegacyRedirect />} />
        <Route path="/fellowship/social-entrepreneurship/apply" element={<SocialImpactFellowshipForm />} />
        <Route path="/fellowship/social-impact-fellowship/apply" element={<Navigate to="/fellowship/social-entrepreneurship/apply" replace />} />
        <Route path="/fellowship/social-impact-fellowship" element={<Navigate to="/fellowship/social-entrepreneurship" replace />} />
        <Route path="/fellowship/:slug" element={<FellowshipToProgrammesRedirect />} />
        <Route path="/fellowship" element={<FellowShip />} />
        <Route path="/apply" element={<ExpressInterest />} />
        <Route path="/applyform" element={<FellowForm />} />

        {/* ================= Work Roles ================= */}
        <Route path="/work-social-info" element={<SocialInfo />} />
        <Route path="/work-social-form" element={<WorkForm />} />

        <Route path="/work-market-info" element={<MarketInfo />} />
        <Route path="/work-market-form" element={<MarketForm />} />

        <Route path="/work-mech-info" element={<MechInfo />} />
        <Route path="/work-mech-form" element={<MechForm />} />

        <Route path="/work-textile-info" element={<TextileInfo />} />
        <Route path="/work-textile-form" element={<TextileForm />} />

        <Route path="/work-biotech-info" element={<BiotechInfo />} />
        <Route path="/work-biotech-form" element={<BiotechForm />} />

        <Route path="/work-cs-info" element={<CSInfo />} />
        <Route path="/work-cs-form" element={<CSForm />} />

        <Route path="/work-elec-info" element={<ElecInfo />} />
        <Route path="/work-elec-form" element={<ElecForm />} />

        <Route path="/work-event-info" element={<EventManagerInfo />} />
        <Route path="/work-event-form" element={<EventManagerForm />} />

        <Route path="/work-web-developer-info" element={<WebDeveloperInfo />} />
        <Route path="/work-web-developer-form" element={<WebDeveloperForm />} />

        {/* ✅ NEW Internship Routes */}
        <Route path="/work-intern-info" element={<InternshipInfo />} />
        <Route path="/work-intern-form" element={<InternshipForm />} />

        <Route path="/work-advisor-info" element={<AdvisorInfo />} />
        <Route path="/work-advisor-form" element={<AdviForm />} />

        {/* ================= Expression of Interest ================= */}
        <Route path="/work-interest-info" element={<InterestInfo />} />
        <Route path="/work-interest-form" element={<InterestForm />} />

        <Route path="/work-lead-info" element={<LeadInfo />} />
        <Route path="/work-lead-form" element={<LeadForm />} />

        {/* ================= REACT_Role_Profiles roles (added alongside existing roles) ================= */}
        {Object.values(ROLE_PROFILES).map((role) => (
          <React.Fragment key={role.slug}>
            <Route path={`/work-${role.slug}-info`} element={<RoleInfo role={role} />} />
            <Route path={`/work-${role.slug}-form`} element={<RoleForm role={role} />} />
          </React.Fragment>
        ))}

        {/* ================= RIACT Workplace (auth + admin) ================= */}
        <Route path="/workplace/login" element={<WorkplaceLogin />} />
        <Route path="/workplace/register" element={<WorkplaceRegister />} />
        <Route path="/workplace/admin" element={<AdminWorkplaceLayout />}>
          <Route index element={<Navigate to="users/pending" replace />} />
          <Route path="users" element={<AdminUsersLayout />}>
            <Route index element={<Navigate to="pending" replace />} />
            <Route path=":filter" element={<AdminUsersPage />} />
          </Route>
          <Route path="active-users" element={<AdminActiveUsersPage />} />
          <Route path="profile-requests" element={<AdminProfileRequestsPage />} />
          <Route path="od" element={<AdminODPage />} />
          <Route path="manage-admins" element={<AdminAdminsPage />} />
          <Route path="registration-roles" element={<AdminWorkplaceRolesPage />} />
          <Route path="projects" element={<AdminProjectsPage />} />
          <Route path="interest" element={<AdminInterestPage />} />
          <Route path="visitors" element={<AdminVisitorsPage />} />
          <Route path="social-eoi" element={<AdminSocialEoiPage />} />
          <Route path="internship" element={<AdminInternshipPage />} />
          <Route
            path="programmes"
            element={
              <AdminProgrammeGuard>
                <ProgrammeAdmin />
              </AdminProgrammeGuard>
            }
          />
          <Route path="riskm" element={<RiskMLayout />}>
            <Route index element={<Navigate to="admin" replace />} />
            <Route path="admin" element={<RiskMAdmin />} />
            <Route path="view/:id" element={<RiskMViewPage />} />
          </Route>
        </Route>
        <Route path="/workplace" element={<UserWorkplaceLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<WorkplaceUserDashboard />} />
          <Route path="od" element={<OdHubPage />} />
          <Route path="od/apply" element={<OdApplyPage />} />
          <Route path="riskm" element={<RiskMLayout />}>
            <Route index element={<Navigate to="submissions" replace />} />
            <Route path="submissions" element={<RiskMMySubmissions />} />
            <Route path="new" element={<RiskMNewSubmission />} />
            <Route path="view/:id" element={<RiskMViewPage />} />
          </Route>
        </Route>
        <Route path="/login" element={<Navigate to="/workplace/login" replace />} />
        <Route path="/register" element={<Navigate to="/workplace/register" replace />} />
        <Route path="/admin" element={<Navigate to="/workplace/admin/users/pending" replace />} />
        <Route path="/riskm/*" element={<Navigate to="/workplace/riskm/submissions" replace />} />

        {/* ================= Standalone Project Route ================= */}
        {/* splat: Khyora renders its own nested routes (/products/flushable-tissue, ...) */}
        <Route path="/projects/khyora/*" element={<StandaloneProject><KhyoraMain /></StandaloneProject>} />
        <Route path="/projects/shrimpfeeder" element={<StandaloneProject><ShrimpFeederMain /></StandaloneProject>} />
        <Route path="/projects/cardioguard" element={<CardioGuard />} />
        <Route path="/projects/biopod/*" element={<BioPod />} />
        <Route path="/projects/flowsync/*" element={<StandaloneProject><FlowSyncMain /></StandaloneProject>} />
        <Route path="/projects/vrsimulator" element={<StandaloneProject><VRSimulatorMain /></StandaloneProject>} />
        <Route path="/projects/therbel" element={<StandaloneProject><TherbelMain /></StandaloneProject>} />
        <Route path="/projects/RetinoVR" element={<StandaloneProject><RetinoVRMain /></StandaloneProject>} />
        <Route path="/green-loop-batteries" element={<StandaloneProject><GreenLoopMain /></StandaloneProject>} />
        <Route path="/projects/green-loop-batteries" element={<StandaloneProject><GreenLoopMain /></StandaloneProject>} />

        {/* ================= Fallback ================= */}
        <Route path="*" element={<Error404 />} />

      </Routes>

      {/* Hide Footer on standalone project pages and workplace */}
      {!isReactForChangePage && !isConferencePage && !isKhyoraPage && !isShrimpFeederPage && !isCardioGuardPage && !isBioPodPage && !isFlowSyncPage && !isVRSimulatorPage && !isTherbelPage && !isRetinoVRPage && !isGreenLoopPage && !isWorkplace && !isIdeathonPage && !isQuizPage && !isHostelHackathonPage && !isTheEngineersFramePage && !isIntakeAPage && !isPblAttendancePage && !isExpressionOfInterestPage && !isStudentWorkspacePage && !isAquabyteConnectPage && !isInternshipPage && <Footer />}
    </>
  );
}


// =====================================================
// Root App
// =====================================================
function App() {
  return (
    <Router>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </Router>
  );
}

export default App;
