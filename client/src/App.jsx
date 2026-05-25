import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import CareerTracks from './pages/CareerTracks';
import Checklist from './pages/Checklist';
import Commands from './pages/Commands';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import Notes from './pages/Notes';
import Progress from './pages/Progress';
import Projects from './pages/Projects';
import Resources from './pages/Resources';
import Roadmap from './pages/Roadmap';
import StudyPlans from './pages/StudyPlans';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/study-plans" element={<StudyPlans />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/commands" element={<Commands />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/career-tracks" element={<CareerTracks />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
