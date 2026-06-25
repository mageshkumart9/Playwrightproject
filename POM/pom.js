const {test,expect}=require('@playwright/test')

class SignUp{

    constructor(page){
        this.page=page
        this.fname=this.page.locator("input[name='firstName']")
        this.lname=this.page.locator("input[name='lastName']")
        this.username=this.page.locator("input[name='username']")
          this.email=this.page.locator("input[name='emailAddress']")
            this.password=this.page.locator("input[name='password']")
              this.confirmPass=this.page.locator("input[name='confirmPassword']")
              this.concern=this.page.locator("(//input[@type='checkbox'])[1]")
              this.concern2=this.page.locator("(//input[@type='checkbox'])[2]")
        this.create=page.locator("//button[@type='submit']")
        this.homename=page.locator("(//p)[2]")
    }

    async form(name,lastname,user,mail,pass){
        await this.fname.type(name)
        await this.lname.type(lastname)
        await this.username.type(user)
        await this.email.type(mail)
        await this.password.type(pass)
        await this.confirmPass.type(pass)
        await this.concern.check()
        await this.concern2.check()
        await Promise.all([
            this.page.waitForNavigation({waitUntil:'networkidle'}),
            this.create.click()
        ])
      

    }

    async validationstep(name){
   expect(await this.homename.innerText()).toContain(name)
    }
}
module.exports={SignUp}