// CRITICAL: Import 'test' from your local fixtures file, not the default library!
import { test, expect } from './fixtures';
import { goToPracticePageAndClickGlobalFeed } from './helper';

test.describe('tests', () => {
      test(
            'create and delete article',
            { tag: '@create' },
            async ({ page, articleContext }) => {
                  await goToPracticePageAndClickGlobalFeed(page);

                  // 2. Assertion using the title passed to us by the fixture
                  await expect(
                        page.getByRole('heading', { name: articleContext }),
                  ).toBeVisible();
            },
      );
});
