import { MailIcon, LockIcon, LogInIcon } from 'lucide-react';
import { DefaultInput } from '../DefaultInput';
import { DefaultButton } from '../DefaultButton';
import styles from './styles.module.css';

export function MainForm() {
  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>

      <div className={styles.header}>
        <h1 className={styles.title}>Bem-vindo de volta</h1>
        <p className={styles.subtitle}>Faça login para continuar</p>
      </div>

      <div className={styles.divider} />

      <div className={styles.formRow}>
        <DefaultInput
          labelText="E-mail"
          id="email"
          type="email"
          placeholder="seu@email.com"
          icon={<MailIcon size={18} />}
        />
      </div>

      <div className={styles.formRow}>
        <DefaultInput
          labelText="Senha"
          id="password"
          type="password"
          placeholder="••••••••"
          icon={<LockIcon size={18} />}
        />
      </div>

      <a href="#" className={styles.forgotPassword}>Esqueceu a senha?</a>

      <div className={styles.formRow}>
        <DefaultButton
          icon={<LogInIcon size={18} />}
          label="Entrar"
          type="submit"
        />
      </div>

    </form>
  );
}