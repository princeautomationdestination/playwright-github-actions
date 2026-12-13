import {test,expect} from './fixture/loginfixture'

test('Validate clicking on Time',async({loggedinpage})=>{
    
    await loggedinpage.getByRole('link', { name: 'Time' }).click()
});