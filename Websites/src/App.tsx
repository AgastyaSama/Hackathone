import { useState } from "react";
import { LanguageProvider } from "./components/LanguageContext";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { CoreFeatures } from "./components/CoreFeatures";
import { HowItWorks } from "./components/HowItWorks";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { BackgroundBoxes } from "./components/BackgroundBoxes";
import { DotBackground } from "./components/DotBackground";
import { FarmerProfilePage } from "./components/FarmerProfilePage";
import { ConversationalInterfacePage } from "./components/ConversationalInterfacePage";
import { ActivityTrackingPage } from "./components/ActivityTrackingPage";
import { PersonalizedAdvisoryPage } from "./components/PersonalizedAdvisoryPage";
import { RemindersAlertsPage } from "./components/RemindersAlertsPage";
import { KnowledgeEnginePage } from "./components/KnowledgeEnginePage";

type PageType = 'home' | 'farmer-profiling' | 'conversational-interface' | 'activity-tracking' | 'personalized-advisory' | 'reminders-alerts' | 'knowledge-engine';
type SubPageType = string | null;

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentSubPage, setCurrentSubPage] = useState<SubPageType>(null);
  const [pageData, setPageData] = useState<any>(null);

  const handleFeatureClick = (featureKey: string) => {
    switch (featureKey) {
      case 'farmer-profiling':
        setCurrentPage('farmer-profiling');
        break;
      case 'conversational-interface':
        setCurrentPage('conversational-interface');
        break;
      case 'activity-tracking':
        setCurrentPage('activity-tracking');
        break;
      case 'personalized-advisory':
        setCurrentPage('personalized-advisory');
        break;
      case 'reminders-alerts':
        setCurrentPage('reminders-alerts');
        break;
      case 'knowledge-engine':
        setCurrentPage('knowledge-engine');
        break;
      default:
        setCurrentPage('home');
    }
    setCurrentSubPage(null);
    setPageData(null);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setCurrentSubPage(null);
    setPageData(null);
  };

  const handleSubPageNavigation = (subPage: string, data?: any) => {
    setCurrentSubPage(subPage);
    setPageData(data);
  };

  const handleBackToParentPage = () => {
    setCurrentSubPage(null);
    setPageData(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <BackgroundBoxes className="min-h-screen">
            <Header />
            <HeroSection />
            <CoreFeatures onFeatureClick={handleFeatureClick} />
            <HowItWorks />
            <Testimonials />
            <Footer />
          </BackgroundBoxes>
        );
      case 'farmer-profiling':
        return (
          <DotBackground>
            <FarmerProfilePage 
              onBack={handleBackToHome} 
              onNavigate={handleSubPageNavigation}
              currentSubPage={currentSubPage}
              pageData={pageData}
              onBackToParent={handleBackToParentPage}
            />
          </DotBackground>
        );
      case 'conversational-interface':
        return (
          <DotBackground>
            <ConversationalInterfacePage 
              onBack={handleBackToHome}
              onNavigate={handleSubPageNavigation}
              currentSubPage={currentSubPage}
              pageData={pageData}
              onBackToParent={handleBackToParentPage}
            />
          </DotBackground>
        );
      case 'activity-tracking':
        return (
          <DotBackground>
            <ActivityTrackingPage 
              onBack={handleBackToHome}
              onNavigate={handleSubPageNavigation}
              currentSubPage={currentSubPage}
              pageData={pageData}
              onBackToParent={handleBackToParentPage}
            />
          </DotBackground>
        );
      case 'personalized-advisory':
        return (
          <DotBackground>
            <PersonalizedAdvisoryPage 
              onBack={handleBackToHome}
              onNavigate={handleSubPageNavigation}
              currentSubPage={currentSubPage}
              pageData={pageData}
              onBackToParent={handleBackToParentPage}
            />
          </DotBackground>
        );
      case 'reminders-alerts':
        return (
          <DotBackground>
            <RemindersAlertsPage 
              onBack={handleBackToHome}
              onNavigate={handleSubPageNavigation}
              currentSubPage={currentSubPage}
              pageData={pageData}
              onBackToParent={handleBackToParentPage}
            />
          </DotBackground>
        );
      case 'knowledge-engine':
        return (
          <DotBackground>
            <KnowledgeEnginePage 
              onBack={handleBackToHome}
              onNavigate={handleSubPageNavigation}
              currentSubPage={currentSubPage}
              pageData={pageData}
              onBackToParent={handleBackToParentPage}
            />
          </DotBackground>
        );
      default:
        return null;
    }
  };

  return (
    <LanguageProvider>
      {renderCurrentPage()}
    </LanguageProvider>
  );
}