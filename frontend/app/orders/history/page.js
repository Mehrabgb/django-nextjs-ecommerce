import GetOrdersHistory from "@/data/orders/get_orders_history";
import OrderItems from "@/components/orders/orders";

export const metadata = {
  title: "Payed orders page",
  description: "this is payed orders page",
};

export default async function Orders(){
    const orders=await GetOrdersHistory()

    if(orders === null)
    {return <h1 className="flex text-4xl text-red-700 justify-center p-100">You must Login first</h1>}
    if(orders.orderitems?.length === 0 )
    {return <h1 className="flex justify-center p-100">Cart is empty</h1>}
    
    return <div>
    {orders.map(order => (<div rout={'history'} key={order.id} className="m-10">
        <OrderItems  products={order}/>
        <hr className="m-5"/>
        </div>))}
    </div>
}