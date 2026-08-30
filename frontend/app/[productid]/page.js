import AddToCartButton from "@/components/buttons/add_to_cart_button";
import GetProduct from "@/data/products/get_product";
import Image from "next/image";
import { cookies } from "next/headers";

export async function generateMetadata({ params }) {
    const { productid } = await params
    const product = await GetProduct({id:productid})

    return {
        title: product.title,
        description: product.description,
        robots: {
            index: true,
            follow: true,
        },
    }
}

export default async function Product({params}){
    const {productid}=await params;
    const cookieStore = await cookies()
    const refreshToken = cookieStore.get('refresh_token')?.value
    const product=await GetProduct({id:productid})
    
    return <main className="p-6">
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 ">
        
        <div className="relative w-full overflow-hidden rounded-xl bg-gray-100 min-w-0">
          <Image
            src={product.image}
            alt={product.title}
            width={800}
            height={500}
            className="h-full w-full object-contain"
          />
        </div>

        <div className=" min-w-0">
          
          <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600">
            {product.category}
          </span>

          <h1 className="mt-4 text-3xl font-bold">
            {product.title}
          </h1>

          <p className="mt-4 text-3xl font-bold text-blue-600">
            ${product.price}
          </p>

          <div className="mt-6">
            <h2 className="text-xl font-semibold">
              Description
            </h2>

            <p className="mt-2 leading-7 text-gray-500 text-xl">
              {product.description}
            </p>
          </div>

          <div className="flex mt-6 space-x-5 ">
            
            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">
                Available Inventory
              </p>

              <p className="mt-1 text-xl font-bold">
                {product.inventory}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">
                Total Sales
              </p>

              <p className="mt-1 text-xl font-bold">
                {product.sales}
              </p>
            </div>

          </div>

          <div className="mt-8">
            {refreshToken && <AddToCartButton id={product.id} />}
          </div>

        </div>
      </div>
    </main>

}