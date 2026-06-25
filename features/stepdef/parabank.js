const {Given,When,Then}=require('@cucumber/cucumber')
const {expect}=require('@playwright/test')
const{chromium}=require('playwright')

         Given('Launch Browser and url', async function () {
          const b=await chromium.launch({headless:false})
          const c=await b.newContext()
          this.page=await c.newPage()
          await this.page.goto("https://parabank.parasoft.com/parabank/register.htm")
         });



         When('click register',async function () {
          await this.page.locator("//a[text()='Register']").click()
         });

  

         Then('validate firstname is vivible',async function () {
           await expect(this.page.locator("//b[text()='First Name:']")).toBeVisible()
    await this.page.waitForTimeout(3000)
         });