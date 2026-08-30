import PayOrderBottun from "@/components/buttons/pay_order_button";
import OrderItem from "./order_item"

export default function OrderItems(props){
    const {products,rout}=props
   
    return <div><ul className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.orderitems.map(product => <OrderItem rout={rout} key={product.id} productt={product}/>)}
    </ul>
    {rout !== 'history' ? 
    <p className='bg-[#181B21] text-white p-3 rounded-lg'>{products.address}</p> :
    <PayOrderBottun id={products.id}/>}
    </div>
    
}