import {test,expect} from './fixture/loginfixture'
// import {expect} from '@playwright/test'

test('Validate clicking on PIM',async({loggedinpage})=>{
    await loggedinpage.getByText('PIM').click()
});