import { test, expect } from '@playwright/test';

test.describe('E2E tests - Dogs', () => {
  // TEST 3: Positive E2E test - Page load
  test('Test 3: Dog image loads successfully when page opens', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    
    // Wait for image to load
    await page.waitForSelector('.dog-image', { timeout: 10000 });
    
    const imageSrc = await page.getAttribute('.dog-image', 'src');
    expect(imageSrc).toBeTruthy();
    expect(imageSrc).toMatch(/^https:\/\//);
  });

  // TEST 4: Positive E2E test - Button click
  test('Test 4: New dog image loads when button is clicked', async ({ page }) => {
    await page.goto('http://localhost:5173');
    
    // Wait for initial image
    await page.waitForSelector('.dog-image');
    const initialSrc = await page.getAttribute('.dog-image', 'src');
    
    // Click button and wait for API call
    await Promise.all([
      page.waitForResponse(response => 
        response.url().includes('/api/dogs/random') && response.status() === 200
      ),
      page.click('.fetch-button')
    ]);
    
    // Wait for new image
    await page.waitForSelector('.dog-image', { timeout: 10000 });
    const newSrc = await page.getAttribute('.dog-image', 'src');
    
    expect(newSrc).toBeTruthy();
    expect(newSrc).toMatch(/^https:\/\//);
  });

  // TEST 5: Negative E2E test - API failure
  test('Test 5: Error message displays when API call fails', async ({ page }) => {
    // Mock API to fail
    await page.route('**/api/dogs/random', route => route.abort());
    
    await page.goto('http://localhost:5173');
    
    // Check for error message
    const errorElement = page.locator('.error');
    await expect(errorElement).toBeVisible();
    await expect(errorElement).toContainText(/error/i);
  });
});