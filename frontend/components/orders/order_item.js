import Link from "next/link";
import Image from "next/image";


export default function OrderItem(props){
    const {productt ,rout}=props
    const product=productt.product

    return <li className="m-5 rounded-xl">

      <div className="p-1 overflow-hidden rounded-xl bg-[#181B21] shadow-sm transition hover:shadow-lg">

      <Link href={`/${product.id}`}>
        <div className="relative h-64 w-full overflow-hidden rounded-xl">
          <Image
            src={product.image}
            alt={product.title}
            width={500}
            height={300}
            className="object-cover transition duration-300 hover:scale-105"
          />
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/${product.id}`}>
          <h2 className="mt-1 text-2xl font-semibold hover:text-blue-600">
            {product.title}
          </h2>
        </Link>
        <div className="mt-6">
            <h2 className="text-xl font-semibold">
              Description
            </h2>

            <p className="mt-2 leading-7 text-gray-500 text-xl">
              {product.description}
            </p>
          </div>
        <div className="flex justify-between">
        <div><p className="mt-3 text-xl font-bold">
          ${product.price}
        </p>
        <p className="text-sm text-gray-500 py-2">
          {product.category}
        </p></div>
        <div className="p-6 flex space-x-3">
          
          {rout === 'history' ?<div className="flex items-center space-x-1 rounded-xl border p-4">
            <p className="text-sm text-gray-500">
              Available Inventory
            </p>

            <p className="mt-1 text-lg font-bold">
              {product.inventory}
            </p>
          </div> : null}
          <p className="flex py-4 justify-center text-lg w-16 items-center text-gray-200
           bg-[#181B21] border rounded-xl">Qty: {productt.quantity}</p>

        </div>
        </div>

      </div>
      
    </div>
    </li>
}