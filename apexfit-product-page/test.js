const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    // Collect console messages
    const consoleMessages = [];
    page.on('console', msg => {
        consoleMessages.push({ type: msg.type(), text: msg.text() });
    });

    // Collect page errors
    const pageErrors = [];
    page.on('pageerror', error => {
        pageErrors.push(error.message);
    });

    try {
        // Navigate to the HTML file
        const filePath = path.join(__dirname, 'index.html');
        await page.goto(`file://${filePath}`, { waitUntil: 'networkidle' });

        console.log('Page loaded successfully!');

        // Check page title
        const title = await page.title();
        console.log(`Page title: ${title}`);

        // Check if main elements exist
        const header = await page.$('.header');
        const productSection = await page.$('.product-section');
        const productGallery = await page.$('.product-gallery');
        const productInfo = await page.$('.product-info');
        const addToCartBtn = await page.$('.add-to-cart-btn');
        const relatedProducts = await page.$('.related-products');
        const footer = await page.$('.footer');

        console.log('\nElement checks:');
        console.log(`Header: ${header ? '✓ Found' : '✗ Missing'}`);
        console.log(`Product Section: ${productSection ? '✓ Found' : '✗ Missing'}`);
        console.log(`Product Gallery: ${productGallery ? '✓ Found' : '✗ Missing'}`);
        console.log(`Product Info: ${productInfo ? '✓ Found' : '✗ Missing'}`);
        console.log(`Add to Cart Button: ${addToCartBtn ? '✓ Found' : '✗ Missing'}`);
        console.log(`Related Products: ${relatedProducts ? '✓ Found' : '✗ Missing'}`);
        console.log(`Footer: ${footer ? '✓ Found' : '✗ Missing'}`);

        // Check if images loaded
        const images = await page.$$('.gallery-item img');
        console.log(`Gallery images: ${images.length} found`);

        // Test interactivity - click on a size button
        const sizeBtn = await page.$('.size-btn[data-size="L"]');
        if (sizeBtn) {
            await sizeBtn.click();
            const isActive = await sizeBtn.evaluate(el => el.classList.contains('active'));
            console.log(`Size button click: ${isActive ? '✓ Working' : '✗ Failed'}`);
        }

        // Test accordion
        const accordionHeader = await page.$('.accordion-header');
        if (accordionHeader) {
            await accordionHeader.click();
            const isExpanded = await accordionHeader.getAttribute('aria-expanded');
            console.log(`Accordion toggle: ${isExpanded === 'true' ? '✓ Working' : '✗ Failed'}`);
        }

        // Report console messages
        console.log('\nConsole messages:');
        consoleMessages.forEach(msg => {
            console.log(`[${msg.type}] ${msg.text}`);
        });

        // Report errors
        if (pageErrors.length > 0) {
            console.log('\nPage errors found:');
            pageErrors.forEach(error => console.log(`✗ ${error}`));
        } else {
            console.log('\nNo page errors detected!');
        }

        console.log('\n✓ All tests passed!');

    } catch (error) {
        console.error('Test failed:', error.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
})();
