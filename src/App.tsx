import React, { useState, useEffect } from 'react';
import { initialPortfolioData } from './data/portfolioData';
import { initialPortfolioDataEn } from './data/portfolioDataEn';
import type { PortfolioData } from './types/portfolio';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AgenticWorkflowSection } from './components/AgenticWorkflowSection';
import { TimelineSection } from './components/TimelineSection';
import { AchievementsSection } from './components/AchievementsSection';
import { Footer } from './components/Footer';
import { MediaModal } from './components/MediaModal';
import { CustomizerModal } from './components/CustomizerModal';
import { ScrollReveal } from './components/ScrollReveal';
import { FloatingAiLogos } from './components/FloatingAiLogos';
import { EtpTesolDemoPage } from './pages/EtpTesolDemoPage';
import { InteractiveShowcaseSection } from './components/interactive/InteractiveShowcaseSection';
import type { ActiveDemoProject } from './components/interactive/InteractiveShowcaseSection';
import type { ExamTrustSubScreen } from './components/interactive/ExamTrustScreenInScreen';

const DEFAULT_TITLE = 'Trung Đức · AI-Augmented Software Engineer | TDTU Alumnus (8.34 - Giỏi)';
const ETP_TITLE = 'ETP TESOL × AI Companion · Đề xuất ý tưởng công nghệ - Nguyễn Trung Đức';

function checkIsEtpDemoRoute(): boolean {
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();
  return (
    path === '/etp-tesol' ||
    path.startsWith('/etp-tesol/') ||
    params.get('demo') === 'etp-tesol' ||
    hash === '#etp-tesol' ||
    hash === '#/etp-tesol'
  );
}

const AppContent: React.FC = () => {
  const { language } = useLanguage();
  const defaultData = language === 'en' ? initialPortfolioDataEn : initialPortfolioData;
  const [isEtpDemo, setIsEtpDemo] = useState<boolean>(() => checkIsEtpDemoRoute());

  useEffect(() => {
    const syncRoute = () => setIsEtpDemo(checkIsEtpDemoRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title = isEtpDemo ? ETP_TITLE : DEFAULT_TITLE;
  }, [isEtpDemo]);

  const handleNavigateHome = () => {
    window.history.pushState({}, '', '/');
    setIsEtpDemo(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Always enforce Light Mode & clear stale skills cache
  useEffect(() => {
    document.documentElement.classList.add('light');
    document.documentElement.classList.remove('dark');
    localStorage.setItem('trungduc_theme', 'light');
    try {
      const saved = localStorage.getItem('trungduc_portfolio_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        let changed = false;
        if (parsed.skills) {
          delete parsed.skills;
          changed = true;
        }
        if (parsed.projects && (!parsed.projects.some((p: any) => p.id === 'nexrall-hr-copilot') || parsed.projects.some((p: any) => p.id === 'nexrall-hr-copilot' && p.liveUrl?.includes('hrnetviet')))) {
          delete parsed.projects;
          changed = true;
        }
        if (parsed.experiences) {
          delete parsed.experiences;
          changed = true;
        }
        if (parsed.profile) {
          parsed.profile.title = initialPortfolioData.profile.title;
          parsed.profile.tagline = initialPortfolioData.profile.tagline;
          parsed.profile.bio = initialPortfolioData.profile.bio;
          parsed.profile.github = initialPortfolioData.profile.github;
          parsed.profile.linkedin = initialPortfolioData.profile.linkedin;
          parsed.profile.stats = initialPortfolioData.profile.stats;
          changed = true;
        }
        if (changed) {
          localStorage.setItem('trungduc_portfolio_data', JSON.stringify(parsed));
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Portfolio data state with LocalStorage persistence per language
  const [data, setData] = useState<PortfolioData>(defaultData);

  // Sync data when language toggles if no custom overrides or update base
  useEffect(() => {
    try {
      const storageKey = `trungduc_portfolio_data_${language}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (language === 'vi' && parsed?.profile?.bio?.startsWith('Kỹ sư phần mềm')) {
          parsed.profile.bio = defaultData.profile.bio;
        }
        setData({
          ...defaultData,
          ...parsed,
        });
        return;
      }
    } catch (e) {
      console.error('Error loading saved portfolio data:', e);
    }
    setData(defaultData);
  }, [language]);

  // Media Modal state
  const [mediaModal, setMediaModal] = useState<{
    isOpen: boolean;
    data: { type: 'video' | 'image'; url: string; title: string } | null;
  }>({
    isOpen: false,
    data: null,
  });

  // Customizer Modal state
  const [isCustomizerOpen, setIsCustomizerOpen] = useState<boolean>(false);

  // Interactive Screen-in-Screen Showcase state
  const [activeDemoProject, setActiveDemoProject] = useState<ActiveDemoProject>('examtrust');
  const [examTrustSubScreen, setExamTrustSubScreen] = useState<ExamTrustSubScreen>('analytics');

  const handleSelectDemoProject = (
    project: ActiveDemoProject,
    subScreen?: ExamTrustSubScreen
  ) => {
    setActiveDemoProject(project);
    if (subScreen) {
      setExamTrustSubScreen(subScreen);
    }
  };

  const handleLaunchDemoAndScroll = (
    project: ActiveDemoProject,
    subScreen?: ExamTrustSubScreen
  ) => {
    handleSelectDemoProject(project, subScreen);
    const targetId =
      project === 'examtrust'
        ? 'project-examtrust'
        : project === 'netviet'
          ? 'project-netviet'
          : 'project-n8n-ats';
    const el = document.getElementById(targetId) || document.getElementById('live-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Save handler from customizer
  const handleSaveData = (newData: PortfolioData) => {
    setData(newData);
    try {
      localStorage.setItem(`trungduc_portfolio_data_${language}`, JSON.stringify(newData));
    } catch {
      // ignore
    }
  };

  // Reset to default handler
  const handleResetData = () => {
    setData(defaultData);
    try {
      localStorage.removeItem(`trungduc_portfolio_data_${language}`);
      localStorage.removeItem('trungduc_portfolio_data');
    } catch {
      // ignore
    }
  };

  const handleOpenMedia = (media: { type: 'video' | 'image'; url: string; title: string }) => {
    setMediaModal({
      isOpen: true,
      data: media,
    });
  };

  const handleCloseMedia = () => {
    setMediaModal({
      isOpen: false,
      data: null,
    });
  };

  if (isEtpDemo) {
    return <EtpTesolDemoPage onNavigateHome={handleNavigateHome} />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300">
      {/* Left Sidebar Navigation (Desktop) & Mobile Drawer */}
      <Navbar
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      {/* Global Physics-Driven Floating AI Logos (fall & bounce across all sections) */}
      <FloatingAiLogos />

      {/* Main Content + Footer offset for Fixed Top Landing Navbar */}
      <div className="pt-16">
        <main>
          <Hero
            profile={data.profile}
            education={data.education}
            onOpenCustomizer={() => setIsCustomizerOpen(true)}
            onOpenMediaModal={handleOpenMedia}
          />

          <ScrollReveal>
            <InteractiveShowcaseSection
              activeProject={activeDemoProject}
              examTrustScreen={examTrustSubScreen}
              onSelectProject={handleSelectDemoProject}
              onOpenMediaModal={handleOpenMedia}
            />
          </ScrollReveal>

          <ScrollReveal>
            <AgenticWorkflowSection
              data={data.agenticWorkflow || defaultData.agenticWorkflow}
              onOpenMediaModal={handleOpenMedia}
            />
          </ScrollReveal>

          <ScrollReveal>
            <TimelineSection
              experiences={data.experiences}
              onOpenMediaModal={handleOpenMedia}
              onOpenCustomizer={() => setIsCustomizerOpen(true)}
              onLaunchDemo={handleLaunchDemoAndScroll}
            />
          </ScrollReveal>

          <ScrollReveal>
            <AchievementsSection
              certifications={data.certifications || defaultData.certifications}
              activities={data.activities || defaultData.activities}
              highSchoolAchievement={data.highSchoolAchievement || defaultData.highSchoolAchievement}
              onOpenMediaModal={handleOpenMedia}
            />
          </ScrollReveal>
        </main>

        {/* Footer */}
        <ScrollReveal>
          <Footer
            profile={data.profile}
          />
        </ScrollReveal>
      </div>

      {/* Video / Image Lightbox Modal */}
      <MediaModal
        isOpen={mediaModal.isOpen}
        onClose={handleCloseMedia}
        media={mediaModal.data}
      />

      {/* Visual Customizer / JSON Editor Modal */}
      <CustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        data={data}
        onSave={handleSaveData}
        onReset={handleResetData}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
