import './App.css';
import './styles/style.css';
import LeftPanel from './components/LeftPanel';
import CenterPanel from './components/CenterPanel';
import RightPanel from './components/RightPanel';

function App() {
  return (
    <div className="container">
      <LeftPanel />
      <CenterPanel />
      <RightPanel />
    </div>
  );
}

export default App;
