import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  async goto() {
    // For native apps there's usually no URL navigation; keep as placeholder.
  }

  async login(username: string, password: string) {
    // Use common selector strategies; adapt these to your app under test.
    const user = this.screen.getByPlaceholder ? this.screen.getByPlaceholder('Email') : this.screen.getByRole('textbox', { name: 'Email' });
    await user.fill(username);
    const pass = this.screen.getByPlaceholder ? this.screen.getByPlaceholder('Password') : this.screen.getByRole('textbox', { name: 'Password' });
    await pass.fill(password);
    await this.screen.getByRole('button', { name: 'Sign in' }).click();
  }
}
