import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  welcomeText() {
    return this.screen.waitForVisible('Approvals');
  }
}
