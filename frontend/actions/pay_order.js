'use server'

import RefreshTokenAction from "@/data/tokens/refreshtoken";
import { redirect } from "next/navigation";

export default async function PayOrder(props){
    const {id,address}=props
    const accesstoken=await RefreshTokenAction()
    const response=await fetch(`http://backend:8000/pay/${id}/`,{
        method:'POST',
        body:JSON.stringify({address:address}),
        headers:{
            'Content-type' : 'application/json',
            Authorization: `Bearer ${accesstoken}`}})
    const data=await response.json()
    redirect('/orders/history')
}