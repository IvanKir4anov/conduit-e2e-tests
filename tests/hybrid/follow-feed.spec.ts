import { buildArticle, buildUser } from '../../src/data/factories';
import { expect, signInAs, test } from '../../src/fixtures';
import { HomePage } from '../../src/pages/home.page';
import { ProfilePage } from '../../src/pages/profile.page';

test('following an author shows their article in Your Feed @regression', async ({
  page,
  api,
  user,
  article,
}) => {
  const reader = await api.register(buildUser());
  // On a clean stand, Global Feed could otherwise show just the expected article.
  const otherAuthor = await api.register(buildUser());
  const otherAuthorApi = api.withToken(otherAuthor.token);
  const otherArticle = await otherAuthorApi.createArticle(buildArticle());

  try {
    await signInAs(page, reader);

    const profile = new ProfilePage(page);
    await profile.goto(user.username);
    await profile.followButton(user.username).click();
    await expect(profile.unfollowButton(user.username)).toBeVisible();

    const home = new HomePage(page);
    await home.goto();
    await home.globalFeedTab.click();
    // A heavily used stand can push this article off the first page.
    // If this check fails, check stand load and pagination before debugging the feed.
    await expect(home.articlePreview(otherArticle.title)).toBeVisible();

    await home.yourFeedTab.click();
    // Check the whole list so a stale Global Feed cannot match on the shared article.
    await expect(home.articlePreviews.getByRole('heading')).toHaveText([article.title]);
  } finally {
    // deleteAfterTest uses the followed author's token. This article belongs to otherAuthor.
    await otherAuthorApi.deleteArticleIfExists(otherArticle.slug);
  }
});
