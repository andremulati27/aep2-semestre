import { useMemo, useState } from 'react';
import { registerUser } from '@/services/auth/authService.js';

const initialValues = {
  fullName: '',
  email: '',
  cpf: '',
  phone: '',
  birthDate: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false,
  notificationsEnabled: false,
};

function onlyDigits(value) {
  return value.replace(/\D/g, '');
}

function validateCpf(value) {
  const cpf = onlyDigits(value);

  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    return false;
  }

  const calculateDigit = (length) => {
    let sum = 0;
    for (let index = 0; index < length; index += 1) {
      sum += Number(cpf[index]) * (length + 1 - index);
    }
    const result = 11 - (sum % 11);
    return result >= 10 ? 0 : result;
  };

  return calculateDigit(9) === Number(cpf[9]) && calculateDigit(10) === Number(cpf[10]);
}

function validate(values) {
  const errors = {};
  const phoneDigits = onlyDigits(values.phone);

  if (!values.fullName.trim()) {
    errors.fullName = 'Informe seu nome completo.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Informe um email valido.';
  }

  if (!validateCpf(values.cpf)) {
    errors.cpf = 'Informe um CPF valido.';
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = 'Informe um telefone com DDD.';
  }

  if (!values.birthDate) {
    errors.birthDate = 'Informe sua data de nascimento.';
  }

  if (values.password.length < 8) {
    errors.password = 'A senha deve ter pelo menos 8 caracteres.';
  }

  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'As senhas precisam ser iguais.';
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = 'Aceite os termos para continuar.';
  }

  return errors;
}

function formatCpf(value) {
  return onlyDigits(value)
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function formatPhone(value) {
  const digits = onlyDigits(value).slice(0, 11);

  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{4})(\d)/, '$1-$2');
  }

  return digits.replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
}

export function useRegisterForm(onSuccess) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [serverMessage, setServerMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const errors = useMemo(() => validate(values), [values]);

  const updateField = (field, value) => {
    const formatters = {
      cpf: formatCpf,
      phone: formatPhone,
    };

    setValues((currentValues) => ({
      ...currentValues,
      [field]: formatters[field] ? formatters[field](value) : value,
    }));
  };

  const updateCheckbox = (field, checked) => {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: checked,
    }));
  };

  const markTouched = (field) => {
    setTouched((currentTouched) => ({
      ...currentTouched,
      [field]: true,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setServerMessage('');
    setTouched(Object.keys(values).reduce((accumulator, key) => ({ ...accumulator, [key]: true }), {}));

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await registerUser({
        ...values,
        cpf: onlyDigits(values.cpf),
        phone: onlyDigits(values.phone),
      });
      onSuccess(result);
    } catch (error) {
      setServerMessage(error.response?.data?.message ?? 'Nao foi possivel criar a conta agora.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    errors,
    isSubmitting,
    markTouched,
    serverMessage,
    submit,
    touched,
    updateCheckbox,
    updateField,
    values,
  };
}
