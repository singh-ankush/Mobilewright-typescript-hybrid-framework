export class BasePage {
  readonly screen: any;
  constructor(screen: any) {
    this.screen = screen;
  }

  async waitForVisible(text: string) {
    await this.screen.getByText(text).waitFor({ state: 'visible' });
  }
}
