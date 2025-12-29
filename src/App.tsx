import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Landing } from './pages/public/Landing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Landing />} />
          <Route path="graves" element={<div className="p-4">Graves Page Placeholder</div>} />
          <Route path="records" element={<div className="p-4">Records Page Placeholder</div>} />
          <Route path="services" element={<div className="p-4">Services Page Placeholder</div>} />
          <Route path="*" element={<div className="p-10 text-center">404 - Not Found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
