'use server'

export default async function GetProducts(props){
    const {sort,category}=props
    const response=await fetch(`http://backend:8000/products/${sort}/${category}`,{next: {
        revalidate: 60*60*12}})
    const data=await response.json()
    return data
}