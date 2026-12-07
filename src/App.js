import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import './App.css';
import LiveStream from '../src/components/LiveStream/LiveStream';
import Stream from '../src/components/Stream/Stream';

function BroadcastLayout() {
  return (
    <div className="App">
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BroadcastLayout />}>
          <Route path="/live/rambhaben-premchand-shah" element={<LiveStream section="all" />} />
          <Route path="/live/rambhaben-premchand-shah/stream" element={<Stream />} />
          <Route path="*" element={<Navigate to="" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}