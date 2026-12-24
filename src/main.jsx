import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'academicons/css/academicons.min.css';
import './styles.css';
import Layout from './components/Layout.jsx';
import About from './pages/About.jsx';
import ProjectList from './pages/ProjectList.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Publications from './pages/Publications.jsx';
import PublicationDetail from './pages/PublicationDetail.jsx';
import Talks from './pages/Talks.jsx';
import Experience from './pages/Experience.jsx';
import NotFound from './pages/NotFound.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<About />} />
          <Route path="projects" element={<ProjectList />} />
          <Route path="ongoing" element={<Navigate to="/projects" replace />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="publications" element={<Publications />} />
          <Route path="publications/:slug" element={<PublicationDetail />} />
          <Route path="experience" element={<Experience />} />
          <Route path="talks" element={<Talks />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
