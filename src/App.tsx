/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CirculensInterface from './components/CirculensInterface';
import AppLayout from './components/app/AppLayout';
import Overview from './pages/app/Overview';
import NewAnalysis from './pages/app/NewAnalysis';
import Pathways from './pages/app/Pathways';
import Fidelity from './pages/app/Fidelity';
import SOP from './pages/app/SOP';
import FieldEvidence from './pages/app/FieldEvidence';
import Matches from './pages/app/Matches';
import KnowledgeGraph from './pages/app/KnowledgeGraph';
import Impact from './pages/app/Impact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CirculensInterface />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Overview />} />
          <Route path="analysis" element={<NewAnalysis />} />
          <Route path="pathways" element={<Pathways />} />
          <Route path="fidelity" element={<Fidelity />} />
          <Route path="sop" element={<SOP />} />
          <Route path="evidence" element={<FieldEvidence />} />
          <Route path="knowledge" element={<KnowledgeGraph />} />
          <Route path="impact" element={<Impact />} />
          <Route path="matches" element={<Matches />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
