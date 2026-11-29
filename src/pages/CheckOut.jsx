import { useState } from "react"
import { useAuthContext } from "../context/AuthContext";
import { useCartContext } from "../context/CartContext";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";


const CheckOut = () => {
    const [address, setAddress] = useState("");
    const [error, setError] = useState(null);
    const {profile,user} = useAuthContext();
    const {cartItems,totalPrice,clearCart} = useCartContext()
    const [loading,setLoading] = useState(false)
    const navigate = useNavigate()


    async function handlePlaceOrder(e){
        e.preventDefault();
        setError(null)
        
        if(!user){
            navigate("/signup")
        }
        if(cartItems.length === 0){
            setError("Your cart is empty.")
            return;
        }
        setLoading(true);
        
        try {
            const {data:orderData,error:orderError} = await supabase.from("orders").insert({
                user_id:user.id,
                total_amount:totalPrice,
                shipping_address:address.trim(),
                status:"pending",
            }).select().single();
            if(orderError){
                throw orderError
            }

            const itemsToInsert = cartItems.map((item)=>(
                {
                order_id: orderData.id,
                product_id: item.id,
                quantity: item.quantity,
                price: item.price,
                }
            ))
                const {error:itemsError} = await supabase.from("order_items").insert(itemsToInsert)
                if(itemsError) throw itemsError
                clearCart();
                navigate("/orders");
                
        } catch (e) {
            setError(e.message)
            console.error(e.message || "error while placing order")
        }finally{
            setLoading(false)
            console.log("clicked")
        }
    }
  return (
    <div className="min-h-screen bg-softWhite text-charcoalBlack py-8 px-4">
        {/* CONTAINER */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* LEFT SIDE */}
             
                    <form
                    onSubmit={handlePlaceOrder}
                    className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
                        <h1 className="text-2xl font-bold">
                            Shipping <span className="text-vibrantOrange">Details</span>
                        </h1>
                        {
                            error && (
                                <p className="text-red-500 text-sm bg-red-50 p-2 rounded-lg">{error}</p>
                            )
                        }
                        <div className="">
                            <label  className="block text-sm font-semibold mb-1">
                                Customer name
                            </label>
                            <input
                            disabled
                             type="text"
                             value={profile?.full_name || user?.email || ""}
                             className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-100 text-slate-600" />
                        </div>
                        <div className="">
                            <label  className="block text-sm font-semibold mb-1">
                                Delivery Address
                            </label>
                            <textarea
                            required
                            rows={4}
                            value={address}
                            onChange={(e)=>setAddress(e.target.value)} 
                            placeholder="House no, Street, City, State, Pincode..."
                            className="w-full p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-vibrantOrange"/>
                        </div>
                        <button 
                        disabled={loading}
                        className="w-full bg-black text-white font-semibold py-3 rounded-xl hover:bg-vibrantOrange transition-colors disabled:opacity-50">
                            {loading?"Placing Order":"Place Order(Cash on Delivery)"}
                        </button>
                    </form>
                
                {/* RIGHT SIDE */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 h-fit shadow-sm flex flex-col gap-4">
                        <h2 className="text-xl font-bold border-b border-slate-200 pb-3">Order summary</h2>
                        <div className="flex flex-col gap-2">
                            {
                                cartItems.map((item)=>{
                                    return <div className="flex justify-between gap-3" key={item.id}>
                                        <span className="font-semibold ">{item.name} × {item.quantity}</span>
                                        <span className="">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                                    </div>
                                })
                            }
                            <div className="flex justify-between text-lg font-bold border-t border-slate-200 pt-3">
                                <span className="">Total price</span>
                                <span className="text-vibrantOrange"> ₹{Number(totalPrice).toLocaleString("en-IN")}</span>
                            </div>
                        </div>
                </div>  
        </div>
    </div>
  )
}

export default CheckOut