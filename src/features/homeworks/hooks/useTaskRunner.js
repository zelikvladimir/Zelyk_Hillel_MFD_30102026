import { useCallback, useState } from 'react';
import { formatLogArgs } from '../../../utils/format.js';

/**
 * Запускає завдання, збирає все, що воно виводить через `log`, і зберігає вибране завдання.
 * Вивід також дублюється в Console браузера.
 *
 * @returns {{
 *   activeTask: object|null,
 *   outputLines: string[],
 *   selectTask: (task: object) => void,
 *   rerun: () => void,
 *   reset: () => void,
 * }}
 */
export default function useTaskRunner() {
  const [activeTask, setActiveTask] = useState(null);
  const [outputLines, setOutputLines] = useState([]);

  const runTask = useCallback((task) => {
    const lines = [];
    const log = (...args) => {
      console.log(...args);
      lines.push(formatLogArgs(args));
    };
    try {
      task.run?.(log);
    } catch (error) {
      log('Помилка:', error.message);
    }
    setOutputLines(lines);
  }, []);

  const selectTask = useCallback(
    (task) => {
      setActiveTask(task);
      runTask(task);
    },
    [runTask]
  );

  const rerun = useCallback(() => {
    if (activeTask) runTask(activeTask);
  }, [activeTask, runTask]);

  const reset = useCallback(() => {
    setActiveTask(null);
    setOutputLines([]);
  }, []);

  return { activeTask, outputLines, selectTask, rerun, reset };
}
