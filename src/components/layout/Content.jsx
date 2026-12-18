import Button from '../ui/Button.jsx';
import OutputBlock from '../ui/OutputBlock.jsx';
import './Content.css';

const tabId = (taskId) => `tab-${taskId}`;
const PANEL_ID = 'task-panel';

export default function Content({ homeWork, activeTask, outputLines, onSelectTask, onRerun }) {
  if (!homeWork) {
    return (
      <main className="content">
        <p className="content__hint">Оберіть домашнє завдання в меню зліва.</p>
      </main>
    );
  }

  const TaskComponent = activeTask?.Component;
  const { tasks } = homeWork;

  // Навігація стрілками між вкладками за шаблоном ARIA Tabs.
  const handleKeyDown = (event, index) => {
    const lastIndex = tasks.length - 1;
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = lastIndex;
    else return;

    event.preventDefault();
    document.getElementById(tabId(tasks[nextIndex].id))?.focus();
  };

  return (
    <main className="content">
      <h2 className="content__title">{homeWork.title}</h2>

      <div className="content__tabs" role="tablist" aria-label={homeWork.title}>
        {tasks.map((task, index) => {
          const isActive = task.id === activeTask?.id;
          return (
            <Button
              key={task.id}
              id={tabId(task.id)}
              variant="subtab"
              active={isActive}
              role="tab"
              aria-selected={isActive}
              aria-controls={PANEL_ID}
              tabIndex={isActive || (!activeTask && index === 0) ? 0 : -1}
              onClick={() => onSelectTask(task)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {task.title}
            </Button>
          );
        })}
      </div>

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={activeTask ? tabId(activeTask.id) : undefined}>
        {TaskComponent && <TaskComponent />}

        {activeTask?.run && (
          <OutputBlock
            aria-live="polite"
            actions={
              <Button variant="outline" onClick={onRerun}>
                Запустити ще раз
              </Button>
            }
          >
            <pre className="output-block__content">{outputLines.join('\n')}</pre>
          </OutputBlock>
        )}
      </div>
    </main>
  );
}
