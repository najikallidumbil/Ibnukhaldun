import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LanguageProvider } from './context/LanguageContext';
import { StudyProvider } from './context/StudyContext';
import { ThemeProvider } from './context/ThemeContext';
import { BiographyPage } from './pages/BiographyPage';
import { DocumentaryPage } from './pages/DocumentaryPage';
import { EducationPage } from './pages/EducationPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { LibraryPage } from './pages/LibraryPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { MuqaddimahPage } from './pages/MuqaddimahPage';
import { QrPage } from './pages/QrPage';
import { QuotationsPage } from './pages/QuotationsPage';
import { RelevancePage } from './pages/RelevancePage';
import { ResearchPage } from './pages/ResearchPage';
import { SearchPage } from './pages/SearchPage';
import { TheoriesPage } from './pages/TheoriesPage';
import { TimelinePage } from './pages/TimelinePage';
import { TravelMapPage } from './pages/TravelMapPage';
import { VideosPage } from './pages/VideosPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <StudyProvider>
          <HashRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/biography" element={<BiographyPage />} />
                <Route path="/education" element={<EducationPage />} />
                <Route path="/map" element={<TravelMapPage />} />
                <Route path="/timeline" element={<TimelinePage />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/muqaddimah" element={<MuqaddimahPage />} />
                <Route path="/quotations" element={<QuotationsPage />} />
                <Route path="/theories" element={<TheoriesPage />} />
                <Route path="/theories/:slug" element={<TheoriesPage />} />
                <Route path="/videos" element={<VideosPage />} />
                <Route path="/documentary" element={<DocumentaryPage />} />
                <Route path="/research" element={<ResearchPage />} />
                <Route path="/materials" element={<MaterialsPage />} />
                <Route path="/relevance" element={<RelevancePage />} />
                <Route path="/learn" element={<LearnPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/qr" element={<QrPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Layout>
          </HashRouter>
        </StudyProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
