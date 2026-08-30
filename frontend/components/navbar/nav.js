'use client'

import { usePathname } from "next/navigation";
import Link from "next/link"
import Logout from "@/actions/logoutaction"

export default function Nav(props){
    const {refreshToken}=props
    const pathname=usePathname()

    return<nav className="flex justify-between shadow-lg bg-blue-950">
        <ul className="flex">
            <li className={pathname === '/'? ' font-blod text-xl text-white p-5 rounded-lg': 'p-5'}><Link href='/'>Home</Link></li>
            {refreshToken &&<li className={pathname === '/orders' ? ' text-white font-blod text-xl p-5 rounded-lg': 'p-5'}><Link href='/orders'>Cart</Link></li>}
            {refreshToken &&<li className={pathname.startsWith('/orders/history') ? ' text-white font-blod text-xl p-5 rounded-lg': 'p-5'}><Link href='/orders/history'>Pay history</Link></li>}





        </ul>
        <div className='flex'>
            {!refreshToken &&<div className={pathname.startsWith('/login')? ' text-white font-blod text-xl p-5 rounded-lg': 'p-5'}><Link href='/login'>Login</Link></div>}
            {!refreshToken &&<div className={pathname.startsWith('/register')? ' text-white font-blod text-xl p-5 rounded-lg': 'p-5'}><Link href='/register'>Register</Link></div>}
            {refreshToken && <button className="py-5 pr-10" type="submit" onClick={Logout}>Logout</button>}
        </div>
    </nav>
}