import {test as teardown} from '@playwright/test'

teardown('Global Tear down',async()=>{
    console.log("This is the Global Tear Down")
});