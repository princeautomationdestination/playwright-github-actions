import {test,expect} from '@playwright/test'

test('validate response of api', async ({request})=>{

    const createBookingPayload={
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}

    const response=await request.post("/booking",{
        headers:{
            'content-type':'application/json'
        },
        data: createBookingPayload
    })

    console.log(await response.status)
    

    // console.log(await response.json())

    // console.log(await response.status())
    // expect(await response.status()).toBe(200)
    // expect(await response.ok()).toBeTruthy()
    // const responseBody=await response.json()
    // expect(responseBody.booking).toMatchObject(createBookingPayload)
    // expect(typeof responseBody.bookingid).toBe('number')
    // expect(typeof responseBody.booking).toBe('object')
    // expect(Array.isArray(responseBody)).toBeFalsy()
    // console.log(await response.headers())
    // expect(await response.headers()['content-type']).toContain('application/json;')

    


})