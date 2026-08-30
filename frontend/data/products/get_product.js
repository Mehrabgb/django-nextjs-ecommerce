export default async function GetProduct(props){
    const {id}=props
    const response=await fetch(`http://backend:8000/product/${id}`,{cache: 'no-store'})
    const data=await response.json()
    return data
}