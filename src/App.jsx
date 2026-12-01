import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Homes from './pages/Homes.jsx';
import HomeDetail from './pages/HomeDetail.jsx';
import Studio from './pages/Studio.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ProcessPage from './pages/ProcessPage.jsx';
import EstimatePage from './pages/EstimatePage.jsx';
import JournalPage from './pages/JournalPage.jsx';
import Article from './pages/Article.jsx';
import Contact from './pages/Contact.jsx';
import Legal from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="homes" element={<Homes />} />
        <Route path="homes/:slug" element={<HomeDetail />} />
        <Route path="studio" element={<Studio />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="process" element={<ProcessPage />} />
        <Route path="estimate" element={<EstimatePage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="journal/:slug" element={<Article />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Legal kind="privacy" />} />
        <Route path="terms" element={<Legal kind="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
