'use server'

import RefreshTokenAction from "@/data/tokens/refreshtoken";
import { redirect } from "next/navigation";

export default async function AddToCart(props){
    const {id,quantity}=props

    const accesstoken=await RefreshTokenAction()
    const response=await fetch(`http://backend:8000/orders/${id}`,{
        method:'POST',
        body:JSON.stringify({quantity: quantity}),
        headers:{
            'Content-type' : 'application/json',
            Authorization: `Bearer ${accesstoken}`}})
    const data=await response.json()
    redirect('/orders')
}