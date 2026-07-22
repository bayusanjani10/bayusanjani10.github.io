import asyncio
from playwright.async_api import async_playwright

PROJECTS = [
    ("index.html", "assets/portfolio-main.png"),
    ("projects/what-should-i-eat/index.html", "assets/what-should-i-eat.png"),
    ("projects/pricing-cards/index.html", "assets/pricing-cards.png"),
    ("projects/product-showcase/index.html", "assets/product-showcase.png"),
    ("projects/tip-calculator/index.html", "assets/tip-calculator.png"),
    ("projects/weather-dashboard/index.html", "assets/weather-dashboard.png"),
]

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()

        for path, out in PROJECTS:
            page = await browser.new_page(viewport={"width": 1280, "height": 800})
            await page.goto(f"file:///root/portfolio/{path}")
            await page.wait_for_load_state("networkidle")
            await page.wait_for_timeout(500)
            await page.screenshot(path=f"/root/portfolio/{out}", full_page=True)
            await page.close()
            print(f"OK {out}")

        # Mobile portfolio
        mobile = await browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True)
        await mobile.goto("file:///root/portfolio/index.html")
        await mobile.wait_for_load_state("networkidle")
        await mobile.screenshot(path="/root/portfolio/assets/portfolio-mobile.png", full_page=True)
        print("OK portfolio mobile")
        await mobile.close()

        await browser.close()

asyncio.run(main())
