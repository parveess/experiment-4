import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import ContextApp from './components/ContextApp';
import ReduxApp from './components/ReduxApp';
import './App.css';

// Main App Component with Routing
function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<ContextApp />} />
          <Route path="/redux" element={<ReduxApp />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
