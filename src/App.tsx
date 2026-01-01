import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ConfigurationPage } from './pages/ConfigurationPage';
import { ExercisePage } from './pages/ExercisePage';
import { ResultsPage } from './pages/ResultsPage';
import { HistoryPage } from './pages/HistoryPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ConfigurationPage />} />
        <Route path="/exercise" element={<ExercisePage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
