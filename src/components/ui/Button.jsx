import './Button.css';

/**
 * Спільна кнопка. Усі інші пропси (onClick, role, aria-*, id тощо) передаються в <button>.
 *
 * @param {object} props
 * @param {'primary'|'secondary'|'outline'|'danger'|'tab'|'subtab'|'plain'} [props.variant='primary'] Вигляд кнопки.
 *   `tab` і `subtab` стилізують кнопку як вкладку, `plain` не додає власних стилів
 *   (вигляд задається через `className`).
 * @param {boolean} [props.active=false] Вибрана вкладка (для `tab` і `subtab`).
 * @param {string} [props.type='button'] Тип кнопки.
 * @param {string} [props.className] Додаткові класи.
 */
export default function Button({
  variant = 'primary',
  active = false,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const isStyled = variant !== 'plain';
  const classes = [isStyled && 'btn', isStyled && `btn--${variant}`, active && 'btn--active', className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
