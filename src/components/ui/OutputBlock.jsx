import './OutputBlock.css';

/**
 * Блок «Результат» із заголовком і необов'язковими діями справа від нього.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.actions] Елементи справа від заголовка.
 */
export default function OutputBlock({ actions, children, ...rest }) {
  return (
    <section className="output-block" {...rest}>
      <div className="output-block__header">
        <h2 className="output-block__title">Результат</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}
