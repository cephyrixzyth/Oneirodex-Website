const {chromium} = require('playwright-core')
async function run() {
 const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
 try{
 const page=await browser.newPage()
 await page.goto('http://127.0.0.1:8742/',{waitUntil:'domcontentloaded'})
 await page.frameLocator('iframe').locator('[data-play-clip]').first().waitFor()
 await page.getByRole('button',{name:'Check the release movies'}).click()
 await page.getByText(/real movies passed/).waitFor({timeout:180000});console.log(await page.locator('#result').innerText())
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
