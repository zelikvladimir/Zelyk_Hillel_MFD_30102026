import Button from '../ui/Button.jsx';
import './Sidebar.css';

export default function Sidebar({ homeWorks, activeHomeWorkId, onSelect, onReset }) {
  return (
    <nav className="sidebar" aria-label="Домашні завдання">
      <ul className="sidebar__list">
        {homeWorks.map((homeWork) => {
          const isActive = homeWork.id === activeHomeWorkId;
          return (
            <li key={homeWork.id}>
              <Button variant="tab"
                active={isActive}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelect(homeWork.id)}
              >
                {homeWork.title}
              </Button>
            </li>
          );
        })}
      </ul>
      <Button variant="danger" className="sidebar__reset" onClick={onReset}>
        RESET
      </Button>
    </nav>
  );
}
