import { test, expect } from './fixtures';
import { goToPracticePageAndClickGlobalFeed } from './helper';

test.describe('tests', () => {
      test(
            'create and delete article',
            { tag: '@create' },
            async ({ page, articleContext }) => {
                  await goToPracticePageAndClickGlobalFeed(page);

                  await expect(
                        page.getByRole('heading', { name: articleContext }),
                  ).toBeVisible();
            },
      );
});
