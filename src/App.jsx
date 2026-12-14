import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Media from './pages/Media.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout lang="zhCn" />}>
        <Route index element={<Home />} />
        <Route path="media" element={<Media />} />
      </Route>
      <Route path="/zhTw" element={<Layout lang="zhTw" />}>
        <Route index element={<Home />} />
        <Route path="media" element={<Media />} />
      </Route>
      <Route path="/en" element={<Layout lang="en" />}>
        <Route index element={<Home />} />
        <Route path="media" element={<Media />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
