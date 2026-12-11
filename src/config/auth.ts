export const authConfig = {
  /** Публичная регистрация. Пока выключена: аккаунты создаются по приглашению администратора */
  publicRegistration: false,
  /** Имя cookie сессии. Настоящую cookie (httpOnly) будет ставить сервер NestJS */
  sessionCookie: 'pp_session',
  /** Сколько дней живёт сессия с галочкой «Запомнить меня» */
  rememberDays: 30,
  /** Пауза перед повторной отправкой письма, секунды */
  resendCooldownSeconds: 60,
  /** Работать с тестовым API, пока нет NestJS. Выключить: NEXT_PUBLIC_USE_MOCK_API=false */
  useMockApi: process.env.NEXT_PUBLIC_USE_MOCK_API !== 'false',
  /** Адрес будущего API NestJS */
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api',
  passwordMinLength: 8,
} as const;
