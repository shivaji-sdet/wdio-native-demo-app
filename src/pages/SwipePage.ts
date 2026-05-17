import BasePage from './BasePage';

class SwipePage extends BasePage {

    get swipeTab()        { return $('~Swipe'); }
    get swipeScreenTitle(){ return $('~Swipe-screen'); }
    get carouselContainer(){ return $('~Carousel'); }
    get firstCard()       { return $('//*[@text="FULLY OPEN SOURCE"]'); }
    get secondCard()      { return $('//*[@text="GREAT COMMUNITY"]'); }
    get thirdCard()       { return $('//*[@text="COMPATIBLE"]'); }
    get hiddenMessage()   { return $('//*[@text="You found me!!!"]'); }
    get openSourceLogo()  { return $('//*[contains(@text, "FULLY OPEN SOURCE")]'); }

    async openSwipeTab(): Promise<void> {
        await this.tap(this.swipeTab);
    }

    async swipeCarouselLeft(): Promise<void> {
        await this.swipe('left', 0.5);
    }

    async swipeCarouselRight(): Promise<void> {
        await this.swipe('right', 0.5);
    }

    async swipeToHiddenMessage(maxSwipes: number = 5): Promise<boolean> {
        for (let i = 0; i < maxSwipes; i++) {
            if (await this.hiddenMessage.isDisplayed().catch(() => false)) {
                return true;
            }
            await this.swipe('up', 0.75);
            await browser.pause(800);
        }
        return await this.hiddenMessage.isDisplayed().catch(() => false);
    }

    async scrollToOpenSourceSection(): Promise<void> {
        await this.swipe('up', 0.5);
    }

    async isSwipeScreenDisplayed(): Promise<boolean> {
        return this.isDisplayed(this.swipeScreenTitle);
    }

    async isCardVisible(cardIndex: number): Promise<boolean> {
        const cards = [this.firstCard, this.secondCard, this.thirdCard];
        return this.isDisplayed(cards[cardIndex] ?? this.carouselContainer);
    }

    async isHiddenMessageVisible(): Promise<boolean> {
        return this.isDisplayed(this.hiddenMessage);
    }
}

export default new SwipePage();
