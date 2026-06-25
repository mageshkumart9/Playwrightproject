 const {test,expect}=require('@playwright/test')


 test("practise",async({browser})=>{
   
    const b= await browser.newContext()
    const page=await b.newPage()
    await page.goto("https://todomvc.com/examples/angular/dist/browser/#/all")

    let a=['drinkwater','doworkout','readbooks']
    for(let i=0;i<a.length;i++){
        await page.locator("//h1[text()='Todos']/following-sibling::input").fill(a[i])
        await page.keyboard.press("Enter")
    }
    await page.waitForTimeout(3000)

const options=page.locator("//div[@class='view']/input[@type='checkbox']").all()
// await console.log((await options).length+""+a.length)
await expect((await options).length==a.length).toBeTruthy()
    

    let xpath="//label[text()='" + a[0] + "']/preceding-sibling::input"
    await page.locator(xpath).check()

    await expect(page.locator("//label[text()='drinkwater']/ancestor::li[@class='completed']")).toHaveClass('completed')

    await page.locator("//button[text()=' Clear completed ']") .click()

    const options1=page.locator(" //div[@class='view']/descendant::label").all()

    for(let i=0;i<options1.length;i++){
        await expect(options1.nth(i)).not.toHaveText(a[0])
    }
   
    await page.locator(" //a[text()='Active']") .click()

});



