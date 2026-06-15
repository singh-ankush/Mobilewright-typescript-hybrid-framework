import { test, expect } from '@mobilewright/test'

export class BasePage {
  readonly screen: any;
  constructor(screen: any) {
    this.screen = screen;
  }

  async waitForVisible(text: string) {
    try {
      await test.step(`Waiting for element with text "${text}" to be visible`, async () => {
        await this.screen.getByText(text).waitFor({ state: 'visible' });
      });
    }
    catch (error) {
      throw new Error(`Element with text "${text}" was not visible after waiting. Original error: ${error}`);
    }
  }

  async waitForNetworkState() {
    await this.screen.waitForLoadState('idle');
  }

  async waitAndClickByType(path: string, type: 'text' | 'role' | 'testId') {
    let locator: any;

    switch (type) {
      case 'text':
        locator = this.screen.getByText(path);
        break;

      case 'role':
        locator = this.screen.getByRole(path as any);
        break;

      case 'testId':
        locator = this.screen.getByTestId(path);
        break;

      default:
        throw new Error(`Unsupported locator type: ${type}`);
    }

    try {
      await test.step(`Waiting for element with ${type} "${path}" to be visible and clicking on it`, async () => {
        await locator.waitFor({ state: 'attached' });
        await locator.scrollIntoViewIfNeeded();
        await locator.waitFor({ state: 'visible' });
        await locator.click();
      });
      return locator;
    }
    catch (error) {
      throw new Error(`Failed to click element with ${type} "${path}". Original error: ${error}`);
    }
  }

  async waitandClickByRole(role: string, name: string) {
    const locator = this.screen.getByRole(role, { name });

    try {
      await test.step(`Waiting for element with role "${role}" and name "${name}"`, async () => {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
      });
      return locator;
    } catch (error) {
      throw new Error(`Failed to click element with role "${role}" and name "${name}". Original error: ${error}`);
    }
  }

  async findVirtualizedItembyRole(role: string, name: string) {

    let locator: any;
    try {

      await test.step(`Finding virtualized element with role "${role}" and name "${name}"`, async () => {

        locator = this.screen.getByRole(role, { name });
        if (!await locator.waitFor({ state: 'visible' })) {
          for (let i = 0; i < 20; i++) {
            if (await locator.count() > 0) {
              await locator.scrollIntoViewIfNeeded();
              await locator;
              return locator;
            }
          }
        }

        throw new Error(`Could not find element with name: ${name}`);
      });

    } catch (error) {
      throw new Error(`Error while trying to find virtualized element with role "${role}" and name "${name}". Original error: ${error}`);
    }

  }




}
