import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../buttons/add_to_cart_button";

export default function ProductItem(props){
    const {product,exists}=props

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

        <p className="mt-3 text-xl font-bold">
          ${product.price}
        </p>
        <p className="text-sm text-gray-500 py-2">
          {product.category}
        </p>

        <div className="mt-4 flex gap-2">

          <Link href={`/${product.id}`}
          className="flex-1 rounded-lg border px-4 py-2 text-center transition hover:bg-gray-400">
            View</Link>

          {exists &&<AddToCartButton inventory={product.inventory} id={product.id}/>}
          
        </div>
      </div>
    </div>
    </li>
}