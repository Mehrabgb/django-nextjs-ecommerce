'use server'

import { cookies } from "next/headers";
import Nav from "./nav";

export default async function Header(){
    const cookieStore = await cookies()
    const refreshToken = cookieStore.get('refresh_token')?.value

    return <Nav refreshToken={refreshToken}/>
}