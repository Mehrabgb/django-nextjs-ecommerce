'use client'

import PayOrder from '@/actions/pay_order'
import { useRef,useState } from 'react'

export default function PayOrderBottun(props) {
    const {id}=props
    const address= useRef()
    const [error, setError] = useState('')
    async function handleAddToCart() {
        const entredaddress=address.current.value
        if (!entredaddress) {
            setError('Please enter your address.')
            return
        }

        setError('')

        const data = await PayOrder({id: id,address: entredaddress})

    }

    return (<div>
        <button className="px-5 m-8 flex-1 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700" onClick={handleAddToCart}>
            Pay
        </button>
        <input onChange={() => setError('')} className='bg-gray-400 text-gray-900 p-3 rounded-lg' ref={address} placeholder='Address ...'/>
        {error && (
                <p className="text-red-500 font-bolf text-2xl">{error}</p>)}
        </div>

    )
}