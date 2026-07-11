import { Page } from '@playwright/test';

export const goToPracticePageAndClickGlobalFeed = async (page: Page) => {
      await page.goto('https://conduit.bondaracademy.com/');
      await page.getByText('Global Feed').click();
};
