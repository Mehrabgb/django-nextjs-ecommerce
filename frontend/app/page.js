import GetProducts from "@/data/products/get_products"
import FiltredProducts from "@/components/producs/filtred_products"
import { cookies } from "next/headers"

export const metadata = {
  title: "fullstack resume demo store",
  description: "this is my demo store",
};

export default async function Home() {
  const cookieStore = await cookies()
  const refreshToken = cookieStore.get('refresh_token')?.value
  const exists=refreshToken ? true : false
  const products=await GetProducts({sort:'1',category:'all'})
  return <>
  <FiltredProducts initialProducts={products} exists={exists}/>
  </>
}

