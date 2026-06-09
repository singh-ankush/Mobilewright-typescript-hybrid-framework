import { test, expect } from '@mobilewright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test('login flow using POM', async ({ screen }) => {
  const login = new LoginPage(screen);
  await login.goto();
  await login.login('demo@example.com', 'Password123');

  const home = new HomePage(screen);
  const visible = await home.welcomeText().isVisible();
  expect(visible).toBe(true);
});
