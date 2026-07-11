import { test as setup } from '@playwright/test';

const authFile = '.auth/user.json';

setup('authentication', async ({ page, request }) => {
      const responseLogin = await request.post(
            `${process.env.CONDUIT_API_URL}/api/users/login`,
            {
                  data: {
                        user: {
                              email: process.env.USER_EMAIL as string,
                              password: process.env.USER_PASSWORD as string,
                        },
                  },
            },
      );

      const responseLoginJSON = await responseLogin.json();

      const responseTokenFromLogin = responseLoginJSON.user.token;

      await page.goto(`${process.env.CONDUIT_URL}`);

      await page.evaluate((token) => {
            localStorage.setItem('jwtToken', token);
      }, responseTokenFromLogin);

      const homePageOpeningPromise = page.waitForResponse(
            `${process.env.CONDUIT_API_URL}/api/tags`,
      );
      await page.reload();
      await homePageOpeningPromise;

      await page.context().storageState({ path: authFile });
});
