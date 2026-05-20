import { Link } from 'react-router-dom';
import { useRegisterForm } from '@/hooks/auth/useRegisterForm.js';

function RegisterForm({ onSuccess }) {
  const {
    errors,
    isSubmitting,
    markTouched,
    serverMessage,
    submit,
    touched,
    updateCheckbox,
    updateField,
    values,
  } = useRegisterForm(onSuccess);

  const fieldState = (field) => (touched[field] && errors[field] ? 'is-invalid' : '');

  return (
    <form className="auth-form" noValidate onSubmit={submit}>
      {serverMessage && <div className="alert alert-danger">{serverMessage}</div>}

      <div className="register-grid">
        <div className="register-field register-field--wide">
          <label className="form-label" htmlFor="fullName">
            Nome completo
          </label>
          <input
            className={`form-control ${fieldState('fullName')}`}
            id="fullName"
            onBlur={() => markTouched('fullName')}
            onChange={(event) => updateField('fullName', event.target.value)}
            type="text"
            value={values.fullName}
          />
          <div className="invalid-feedback">{errors.fullName}</div>
        </div>

        <div className="register-field">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            className={`form-control ${fieldState('email')}`}
            id="email"
            onBlur={() => markTouched('email')}
            onChange={(event) => updateField('email', event.target.value)}
            type="email"
            value={values.email}
          />
          <div className="invalid-feedback">{errors.email}</div>
        </div>

        <div className="register-field">
          <label className="form-label" htmlFor="cpf">
            CPF
          </label>
          <input
            className={`form-control ${fieldState('cpf')}`}
            id="cpf"
            inputMode="numeric"
            onBlur={() => markTouched('cpf')}
            onChange={(event) => updateField('cpf', event.target.value)}
            type="text"
            value={values.cpf}
          />
          <div className="invalid-feedback">{errors.cpf}</div>
        </div>

        <div className="register-field">
          <label className="form-label" htmlFor="phone">
            Telefone
          </label>
          <input
            className={`form-control ${fieldState('phone')}`}
            id="phone"
            inputMode="tel"
            onBlur={() => markTouched('phone')}
            onChange={(event) => updateField('phone', event.target.value)}
            type="tel"
            value={values.phone}
          />
          <div className="invalid-feedback">{errors.phone}</div>
        </div>

        <div className="register-field">
          <label className="form-label" htmlFor="birthDate">
            Data de nascimento
          </label>
          <input
            className={`form-control ${fieldState('birthDate')}`}
            id="birthDate"
            onBlur={() => markTouched('birthDate')}
            onChange={(event) => updateField('birthDate', event.target.value)}
            type="date"
            value={values.birthDate}
          />
          <div className="invalid-feedback">{errors.birthDate}</div>
        </div>

        <div className="register-field">
          <label className="form-label" htmlFor="password">
            Senha
          </label>
          <input
            className={`form-control ${fieldState('password')}`}
            id="password"
            onBlur={() => markTouched('password')}
            onChange={(event) => updateField('password', event.target.value)}
            type="password"
            value={values.password}
          />
          <div className="invalid-feedback">{errors.password}</div>
        </div>

        <div className="register-field">
          <label className="form-label" htmlFor="confirmPassword">
            Confirmar senha
          </label>
          <input
            className={`form-control ${fieldState('confirmPassword')}`}
            id="confirmPassword"
            onBlur={() => markTouched('confirmPassword')}
            onChange={(event) => updateField('confirmPassword', event.target.value)}
            type="password"
            value={values.confirmPassword}
          />
          <div className="invalid-feedback">{errors.confirmPassword}</div>
        </div>
      </div>

      <div className="auth-form__checks">
        <div className="form-check">
          <input
            checked={values.acceptedTerms}
            className={`form-check-input ${fieldState('acceptedTerms')}`}
            id="acceptedTerms"
            onBlur={() => markTouched('acceptedTerms')}
            onChange={(event) => updateCheckbox('acceptedTerms', event.target.checked)}
            type="checkbox"
          />
          <label className="form-check-label" htmlFor="acceptedTerms">
            Aceito os termos de uso e a politica de privacidade.
          </label>
          <div className="invalid-feedback">{errors.acceptedTerms}</div>
        </div>

        <div className="form-check">
          <input
            checked={values.notificationsEnabled}
            className="form-check-input"
            id="notificationsEnabled"
            onChange={(event) => updateCheckbox('notificationsEnabled', event.target.checked)}
            type="checkbox"
          />
          <label className="form-check-label" htmlFor="notificationsEnabled">
            Quero receber notificacoes sobre minhas solicitacoes.
          </label>
        </div>
      </div>

      <button className="btn btn-dark w-100" disabled={isSubmitting} type="submit">
        {isSubmitting ? 'Criando conta...' : 'Criar conta'}
      </button>

      <p className="auth-form__footer">
        Ja possui conta? <Link to="/login">Entrar</Link>
      </p>
    </form>
  );
}

export default RegisterForm;
