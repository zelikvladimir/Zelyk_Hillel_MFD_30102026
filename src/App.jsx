import { useState } from 'react';
import Header from './components/layout/Header.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Content from './components/layout/Content.jsx';
import useTaskRunner from './features/homeworks/hooks/useTaskRunner.js';
import { homeWorks } from './features/homeworks/index.js';

export default function App() {
  const [activeHomeWorkId, setActiveHomeWorkId] = useState(null);
  const { activeTask, outputLines, selectTask, rerun, reset } = useTaskRunner();

  const activeHomeWork = homeWorks.find((homeWork) => homeWork.id === activeHomeWorkId) ?? null;

  const handleSelectHomeWork = (homeWorkId) => {
    setActiveHomeWorkId(homeWorkId);
    reset();
  };

  const handleReset = () => {
    setActiveHomeWorkId(null);
    reset();
  };

  return (
    <div className="app">
      <Header />
      <div className="app__body">
        <Sidebar
          homeWorks={homeWorks}
          activeHomeWorkId={activeHomeWorkId}
          onSelect={handleSelectHomeWork}
          onReset={handleReset}
        />
        <Content
          homeWork={activeHomeWork}
          activeTask={activeTask}
          outputLines={outputLines}
          onSelectTask={selectTask}
          onRerun={rerun}
        />
      </div>
    </div>
  );
}
