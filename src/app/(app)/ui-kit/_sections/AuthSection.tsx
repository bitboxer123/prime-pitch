'use client';

import { useState } from 'react';
import { SimpleGrid, Stack } from '@mantine/core';
import { AuthCard, AuthResult } from '@/components/auth';
import { KitSection, KitSubtitle, StateDemo } from '@/components/kit';
import {
  AppButton,
  AppCodeInput,
  AppLinkButton,
  AppPasswordInput,
  AppTextInput,
  PasswordStrength,
} from '@/components/ui';
import {
  authCommonTexts,
  authErrorMessages,
  loginTexts,
  passwordStrengthTexts,
  validationMessages,
} from '@/data/texts';
import { getPasswordChecks, getPasswordScore } from '@/lib/validation';

export function AuthSection() {
  const [password, setPassword] = useState('Prime2026');
  const [code, setCode] = useState('');

  const checks = getPasswordChecks(password);
  const score = getPasswordScore(password);
  const passwordProps = { showLabel: authCommonTexts.showPassword, hideLabel: authCommonTexts.hidePassword };

  return (
    <KitSection
      id="auth"
      title="8. Авторизация"
      description="Компоненты страниц входа, регистрации и восстановления пароля. Сами страницы собраны только из них и базовых компонентов UI Kit."
    >
      <KitSubtitle>Поля</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
        <StateDemo label="Пароль + надёжность">
          <Stack gap="xs" w="100%">
            <AppPasswordInput
              label={authCommonTexts.passwordLabel}
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
              {...passwordProps}
            />
            <PasswordStrength
              score={score}
              label={passwordStrengthTexts.label}
              levelLabel={passwordStrengthTexts.levels[score]}
              rules={(Object.keys(checks) as (keyof typeof checks)[]).map((key) => ({
                label: passwordStrengthTexts.rules[key],
                met: checks[key],
              }))}
            />
          </Stack>
        </StateDemo>
        <StateDemo label="Ошибка">
          <Stack gap="md" w="100%">
            <AppTextInput
              label={authCommonTexts.emailLabel}
              defaultValue="name@"
              error={validationMessages.emailInvalid}
            />
            <AppPasswordInput
              label={authCommonTexts.passwordLabel}
              defaultValue="12345"
              error={validationMessages.passwordTooShort}
              {...passwordProps}
            />
          </Stack>
        </StateDemo>
        <StateDemo label="Код 2FA">
          <AppCodeInput label={loginTexts.twoFactor.codeLabel} value={code} onChange={setCode} />
        </StateDemo>
      </SimpleGrid>

      <KitSubtitle>Карточка формы и экраны результата</KitSubtitle>
      <SimpleGrid cols={{ base: 1, md: 2, xl: 4 }} spacing="lg">
        <StateDemo label="Форма">
          <AuthCard title="Заголовок формы" description="Короткое пояснение" footer="Ссылки под формой">
            <AppButton fullWidth>{loginTexts.submit}</AppButton>
          </AuthCard>
        </StateDemo>
        <StateDemo label="Загрузка">
          <AuthResult tone="loading" title="Проверяем ссылку…" />
        </StateDemo>
        <StateDemo label="Успех">
          <AuthResult tone="success" title="Пароль изменён" description="Теперь можно войти с новым паролем.">
            <AppLinkButton href="#auth" fullWidth>
              {loginTexts.submit}
            </AppLinkButton>
          </AuthResult>
        </StateDemo>
        <StateDemo label="Ошибка">
          <AuthResult tone="error" title="Ссылка не работает" description={authErrorMessages.TOKEN_EXPIRED} />
        </StateDemo>
      </SimpleGrid>
    </KitSection>
  );
}
