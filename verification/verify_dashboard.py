from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    print("Navigating to dashboard...")
    try:
        # Go to Dashboard
        page.goto("http://localhost:3000", timeout=30000)

        # Wait for content to load
        page.wait_for_timeout(5000) # Wait for initial load

        # Check for title or key element
        # KirriDesk is the title
        title = page.title()
        print(f"Page title: {title}")

        # Take screenshot
        page.screenshot(path="verification/dashboard.png")
        print("Screenshot saved to verification/dashboard.png")
    except Exception as e:
        print(f"Error: {e}")
    finally:
        browser.close()

with sync_playwright() as playwright:
    run(playwright)
