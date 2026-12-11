import type { AuthErrorCode, Role } from '@/types';

export const roleLabels: Record<Role, string> = {
  admin: 'Администратор',
  user: 'Пользователь',
};

export const authErrorMessages: Record<AuthErrorCode, string> = {
  VALIDATION_ERROR: 'Проверьте правильность заполнения полей.',
  INVALID_CREDENTIALS: 'Неверный email или пароль.',
  EMAIL_NOT_VERIFIED: 'Email ещё не подтверждён. Проверьте почту или отправьте письмо повторно.',
  EMAIL_TAKEN: 'Этот email уже зарегистрирован. Войдите или восстановите пароль.',
  REGISTRATION_CLOSED: 'Регистрация закрыта. Доступ выдаёт администратор по приглашению.',
  TOKEN_INVALID: 'Ссылка недействительна. Запросите новую.',
  TOKEN_EXPIRED: 'Срок действия ссылки истёк. Запросите новую.',
  INVITE_INVALID: 'Приглашение не найдено. Попросите администратора отправить новое.',
  INVITE_EXPIRED: 'Срок действия приглашения истёк. Попросите администратора отправить новое.',
  TWO_FACTOR_INVALID: 'Неверный код. Проверьте код в приложении и попробуйте ещё раз.',
  RATE_LIMITED: 'Слишком много попыток. Подождите минуту и попробуйте снова.',
  UNAUTHORIZED: 'Сессия истекла. Войдите снова.',
  SERVER_UNAVAILABLE: 'Сервер недоступен. Проверьте подключение к интернету и попробуйте позже.',
};

export const validationMessages = {
  required: 'Заполните поле',
  emailInvalid: 'Введите email в формате name@example.com',
  nameTooShort: 'Имя должно быть не короче 2 символов',
  passwordTooShort: 'Пароль должен быть не короче 8 символов',
  passwordWeak: 'Добавьте в пароль хотя бы одну букву и одну цифру',
  passwordsMismatch: 'Пароли не совпадают',
  termsRequired: 'Нужно согласие с условиями и политикой',
  codeInvalid: 'Введите 6 цифр',
};

export type ValidationMessageKey = keyof typeof validationMessages;

export const passwordStrengthTexts = {
  label: 'Надёжность пароля',
  levels: ['Слабый', 'Слабый', 'Средний', 'Хороший', 'Надёжный'],
  rules: {
    length: 'Не короче 8 символов',
    letter: 'Есть буква',
    digit: 'Есть цифра',
    mixed: 'Есть заглавная и строчная буква',
  },
};

export const authCommonTexts = {
  layoutTagline: 'Футбольная аналитика для вашей команды',
  footer: 'Учебный проект · данные вымышлены',
  showPassword: 'Показать пароль',
  hidePassword: 'Скрыть пароль',
  backToLogin: 'Вернуться ко входу',
  emailLabel: 'Email',
  emailPlaceholder: 'name@example.com',
  passwordLabel: 'Пароль',
  newPasswordLabel: 'Новый пароль',
  confirmPasswordLabel: 'Повторите пароль',
  passwordPlaceholder: 'Не короче 8 символов',
  nameLabel: 'Имя',
  namePlaceholder: 'Как к вам обращаться',
  termsPrefix: 'Я принимаю',
  termsLink: 'условия использования',
  termsJoin: 'и',
  privacyLink: 'политику конфиденциальности',
  logout: 'Выйти',
  retry: 'Попробовать снова',
};

export const loginTexts = {
  title: 'Вход в Prime Pitch',
  description: 'Введите email и пароль, чтобы продолжить.',
  remember: 'Запомнить меня',
  forgot: 'Забыли пароль?',
  submit: 'Войти',
  noAccount: 'Нет аккаунта?',
  register: 'Зарегистрироваться',
  inviteOnly: 'Аккаунты создаёт администратор по приглашению.',
  loginRequired: 'Войдите, чтобы открыть эту страницу.',
  sessionExpired: 'Сессия завершилась. Войдите снова.',
  resendVerification: 'Отправить письмо ещё раз',
  twoFactor: {
    title: 'Двухфакторная проверка',
    description: 'Введите 6-значный код из приложения-аутентификатора.',
    codeLabel: 'Код подтверждения',
    submit: 'Подтвердить',
    back: 'Войти под другим аккаунтом',
  },
};

export const registerTexts = {
  title: 'Регистрация',
  description: 'Создайте аккаунт, чтобы пользоваться аналитикой.',
  submit: 'Создать аккаунт',
  haveAccount: 'Уже есть аккаунт?',
  login: 'Войти',
  closed: {
    title: 'Регистрация по приглашению',
    description:
      'Сейчас доступ к Prime Pitch выдаёт администратор. Если вы получили приглашение, откройте ссылку из письма.',
    action: 'Перейти ко входу',
  },
};

export const forgotPasswordTexts = {
  title: 'Восстановление пароля',
  description: 'Укажите email аккаунта — мы пришлём ссылку для сброса пароля.',
  submit: 'Отправить ссылку',
  success: {
    title: 'Проверьте почту',
    description: 'Если аккаунт с адресом {email} существует, мы отправили на него ссылку для сброса пароля.',
    hint: 'Письмо не пришло? Проверьте папку «Спам» или отправьте ещё раз.',
    resend: 'Отправить ещё раз',
  },
};

export const resetPasswordTexts = {
  title: 'Новый пароль',
  description: 'Придумайте новый пароль для входа.',
  submit: 'Сохранить пароль',
  success: {
    title: 'Пароль изменён',
    description: 'Теперь можно войти с новым паролем.',
    action: 'Войти',
  },
  invalid: {
    title: 'Ссылка не работает',
    action: 'Запросить новую ссылку',
  },
};

export const verifyEmailTexts = {
  title: 'Подтвердите email',
  description: 'Мы отправили письмо со ссылкой на {email}. Перейдите по ссылке, чтобы активировать аккаунт.',
  descriptionNoEmail: 'Мы отправили письмо со ссылкой на ваш email. Перейдите по ссылке, чтобы активировать аккаунт.',
  resend: 'Отправить письмо повторно',
  resendIn: 'Отправить повторно через {seconds} с',
  resent: 'Письмо отправлено ещё раз.',
  verifying: 'Проверяем ссылку…',
  success: {
    title: 'Email подтверждён',
    description: 'Аккаунт активирован. Можно войти.',
    action: 'Войти',
  },
  invalid: {
    title: 'Не удалось подтвердить email',
    action: 'Вернуться ко входу',
  },
};

export const inviteTexts = {
  loading: 'Проверяем приглашение…',
  title: 'Приглашение в Prime Pitch',
  description: '{invitedBy} приглашает вас с ролью «{role}». Заполните данные, чтобы создать аккаунт.',
  emailHint: 'Email указан в приглашении и не меняется',
  submit: 'Создать аккаунт',
  invalid: {
    title: 'Приглашение недействительно',
    action: 'Вернуться ко входу',
  },
};

export const forbiddenTexts = {
  title: 'Нет доступа',
  description: 'Эта страница доступна только администраторам. Если доступ нужен, обратитесь к администратору.',
  action: 'Вернуться к обзору',
};

export const legalTexts = {
  terms: {
    title: 'Условия использования',
    description: 'Документ в разработке. Здесь будут правила использования Prime Pitch.',
  },
  privacy: {
    title: 'Политика конфиденциальности',
    description: 'Документ в разработке. Здесь будет описано, какие данные мы храним и как их защищаем.',
  },
  back: 'Назад',
};

export const authDemoTexts = {
  title: 'Тестовый режим',
  hint: 'Видно только при разработке. Помогает проверить все состояния без сервера.',
  serverDown: 'Сервер недоступен',
  openRegistration: 'Открыть регистрацию',
  accountsTitle: 'Тестовые аккаунты',
  linksTitle: 'Ссылки из писем',
  links: {
    reset: 'Сброс пароля',
    resetExpired: 'Сброс: ссылка устарела',
    verify: 'Подтверждение email',
    inviteAdmin: 'Приглашение (админ)',
    inviteUser: 'Приглашение (пользователь)',
    inviteExpired: 'Приглашение устарело',
  },
  twoFactorCode: 'Код 2FA: {code}',
  open: 'Тест',
  close: 'Закрыть',
};
