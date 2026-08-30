'use client'

import AddToCart from '@/actions/add_to_cart'
import { useRef } from 'react'

export default function AddToCartButton(props) {
    const {id,inventory}=props
    const number= useRef()
    async function handleAddToCart() {
        const entrednumber=number.current.value
        const data = await AddToCart({id:id,quantity:entrednumber})

    }

    return (<div >
        <button className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700" onClick={handleAddToCart}>
            Add to Cart
        </button>
        <input defaultValue='1' className='w-14  text-center text-white-900 font-bold bg-blue-800 mx-2 rounded-lg py-2 ' placeholder='1' type='number' step='1' min='1' max={inventory} ref={number}/>
        </div>
    )
}