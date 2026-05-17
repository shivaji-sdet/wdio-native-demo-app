import swipePage from '../src/pages/SwipePage';
import homePage from '../src/pages/HomePage';
import { SwipeData } from '../src/data/testData';

describe('Swipe Feature', () => {

    beforeEach(async () => {
        await homePage.waitForHomeScreen();
        await swipePage.openSwipeTab();
        await swipePage.swipeCarouselRight(); // reset carousel to first card
    });

    it('should display the Swipe screen', async () => {
        expect(await swipePage.isSwipeScreenDisplayed()).toBe(true);
    });

    it('should display the first card initially', async () => {
        expect(await swipePage.isCardVisible(0)).toBe(true);
    });

    it('should navigate to next card on swipe left', async () => {
        await swipePage.swipeCarouselLeft();
        await browser.pause(500);
        expect(await swipePage.isCardVisible(1)).toBe(true);
    });

    it('should navigate back on swipe right', async () => {
        await swipePage.swipeCarouselLeft();
        await browser.pause(500);
        await swipePage.swipeCarouselRight();
        await browser.pause(500);
        expect(await swipePage.isCardVisible(0)).toBe(true);
    });

    it('should find hidden message after swiping through all cards', async () => {
        const found = await swipePage.swipeToHiddenMessage(SwipeData.maxSwipeAttempts);
        expect(found).toBe(true);
    });

    it('should display hidden message text correctly', async () => {
        await swipePage.swipeToHiddenMessage(SwipeData.maxSwipeAttempts);
        expect(await swipePage.isHiddenMessageVisible()).toBe(true);
    });

    it('should scroll down to reveal additional content', async () => {
        await swipePage.scrollToOpenSourceSection();
    });
});
