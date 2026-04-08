import styles from './styles.module.css';

type DefaultInputProps = {
  id?: string;
  labelText?: string;
  icon?: React.ReactNode;
} & React.ComponentProps<'input'>;

export function DefaultInput({ id, type, labelText, icon, ...rest }: DefaultInputProps) {
  return (
    <div className={styles.inputGroup}>
      {labelText && <label className={styles.label} htmlFor={id}>{labelText}</label>}
      <div className={styles.inputWrapper}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <input className={styles.input} id={id} type={type} {...rest} />
      </div>
    </div>
  );
}