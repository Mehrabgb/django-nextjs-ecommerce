import GetOrders from "@/data/orders/get_orders";
import OrderItems from "@/components/orders/orders";

export const metadata = {
  title: "Orders page",
  description: "this is  orders page",
};

export default async function Orders(){
    const order=await GetOrders()
    
    if(order === null )
    {return <h1 className="flex text-4xl text-red-700 justify-center p-100">You must Login first</h1>}
    
    if(order.orderitems?.length === 0 )
    {return <h1 className="flex justify-center p-100">Cart is empty</h1>}
    
    return <OrderItems  rout={'history'} products={order}/>
}