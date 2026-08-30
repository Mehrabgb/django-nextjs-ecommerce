import RefreshTokenAction from "../tokens/refreshtoken"

export default async function GetOrdersHistory(){
    const accessToken = await RefreshTokenAction()
    
    const response = await fetch('http://backend:8000/orders/history',
        {headers: {Authorization: `Bearer ${accessToken}`},cache: 'no-store'})
            
    const data=await response.json()
    if(!response.ok){
        return null
    }
    return data
}