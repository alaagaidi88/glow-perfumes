import {test,expect} from '@playwright/test';
test('Search, cart, stock checks and order tracking',async({page})=>{
 const shot=async(name:string)=>{if(process.env.CAPTURE)await page.screenshot({path:'docs/screenshots/'+name+'.png'})};
 await page.goto('/');
 const cards=page.locator('article');
 await expect(cards).toHaveCount(9);
 await expect.poll(()=>page.locator('img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).naturalWidth>0))).toBe(true);
 await shot('storefront');
 await page.getByRole('searchbox').fill('eclat');
 await expect(cards).toHaveCount(1);
 await cards.first().getByRole('button').click();
 await page.locator('.bag').click();
 await page.getByRole('button',{name:'+',exact:true}).click();
 await expect(page.locator('.total')).toContainText('570');
 await shot('cart');
 const manage=page.getByRole('link',{name:'Gestion'});
 await manage.click();
 const stock=page.getByLabel('Stock',{exact:true}).first();
 await stock.fill('1');await stock.press('Tab');
 await page.locator('.bag').click();
 await page.getByText('Simuler la commande').click();
 await expect(page.locator('.status')).toContainText('Stock insuffisant');
 await page.getByRole('button',{name:'-',exact:true}).click();
 await page.getByText('Simuler la commande').click();
 await expect(page.locator('.status')).toContainText('succès');
 await manage.click();
 await expect(stock).toHaveValue('0');
 await page.locator('select').selectOption('preparation');
 await page.reload();
 await expect(page.locator('select')).toHaveValue('preparation');
 await page.getByRole('link',{name:'Collection'}).click();
 await expect(cards.first().getByRole('button')).toBeDisabled();
});
test('Phone layout',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 await page.locator('article button').first().click();
 for(const path of ['/', '/#/panier','/#/admin']){
 await page.goto(path);await page.locator('h1').waitFor();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth),path).toBeLessThanOrEqual(390);
 }
});
