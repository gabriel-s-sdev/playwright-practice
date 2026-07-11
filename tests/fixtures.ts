import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

type MyFixtures = {
      articleContext: string;
};

// 2. Extend the base Playwright test object
export const test = base.extend<MyFixtures>({
      articleContext: async ({ page, request }, use) => {
            await page.goto(process.env.CONDUIT_URL as string);

            const token = (await page.evaluate(() =>
                  window.localStorage.getItem('jwtToken'),
            )) as string;

            const body = faker.lorem.paragraph();
            const description = faker.lorem.sentence();
            const title = faker.lorem.words(3);

            const responsePost = await request.post(
                  `${process.env.CONDUIT_API_URL}/api/articles`,
                  {
                        data: {
                              article: {
                                    body,
                                    description,
                                    tagList: [],
                                    title,
                              },
                        },
                        headers: {
                              Authorization: `Token ${token}`,
                        },
                  },
            );
            expect(responsePost.status()).toBe(201);

            const responsePostJSON = await responsePost.json();
            const articleSlug = responsePostJSON.article.slug;

            await use(title);

            const responseDelete = await request.delete(
                  `${process.env.CONDUIT_API_URL}/api/articles/${articleSlug}`,
                  {
                        headers: {
                              Authorization: `Token ${token}`,
                        },
                  },
            );
            expect(responseDelete.status()).toBe(204);
      },
});

// Re-export expect so we can get it all from one file
export { expect };
