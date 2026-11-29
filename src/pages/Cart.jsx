import { useCartContext } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";


const Cart = () => {
    const { cartItems, removeFromCart, totalPrice, totalItems, decreaseQuantity, addToCart, clearCart } = useCartContext()
    const { user } = useAuthContext();
    const navigate = useNavigate()


    function handleProceed(){
        if(!user){
            navigate("/signup")
        }else{
            navigate("/checkout")
        }
    }



    if (cartItems.length === 0) {
        return (
            <div className="h-screen bg-softWhite text-charcoalBlack flex flex-col items-center justify-center gap-4 ">
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
                <p className="text-slate-600">Add some products to get started.</p>
                <Link
                    to="/"
                    className="bg-black text-white px-6 py-2 rounded-xl font-semibold hover:bg-vibrantOrange transition-colors"
                >
                    Back to Store
                </Link>
            </div>
        );
    }
    return (
        <div className="bg-softWhite min-h-screen text-charcoalBlack py-8 px-4">
            {/* CONTAINER */}
            <div className="max-w-5xl mx-auto">

                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold flex gap-2">
                        Your <span className="text-vibrantOrange">cart:</span>{totalItems}</h1>

                    <button
                        onClick={clearCart}
                        className="text-red-500 font-semibold hover:underline">Clear cart</button>
                </div>

                {/* CART AND TOTAL */}
                <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-6">
                    {/* LEFT SIDE */}
                    <div className="md:col-span-2 flex flex-col gap-4">
                        {
                            cartItems.map((cartItem) => {
                                return <div
                                    key={cartItem.id}
                                    className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-4 shadow-sm">

                                    {/* IMAGE CARD */}
                                    <div className="flex items-center gap-4">
                                        <img src={cartItem.image_url} alt={cartItem.name} className="w-20 h-20 object-cover rounded-lg bg-slate-100" />
                                    </div>

                                    {/* PRODUCT NAME AND PRICE */}
                                    <div className="flex flex-col items-center justify-center">
                                        <Link className="font-bold text-lg hover:text-vibrantOrange" to={`/product/${cartItem.id}`}>{cartItem.name}</Link>
                                        <p className="text-slate-600 font-semibold">₹{Number(cartItem.price).toLocaleString("en-IN")}</p>
                                    </div>
                                    {/* FUNCATIONALITIES */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border border-slate-300 rounded-lg">

                                            <button
                                                onClick={() => { decreaseQuantity(cartItem.id) }}
                                                className="px-3 py-1 font-bold hover:bg-slate-10">
                                                -
                                            </button>

                                            <span className="px-3 py-1 font-semibold">
                                                {cartItem.quantity}
                                            </span>

                                            <button
                                                onClick={() => { addToCart(cartItem) }}
                                                className="px-3 py-1 font-bold hover:bg-slate-10">
                                                +
                                            </button>

                                        </div>
                                        <button
                                            onClick={() => removeFromCart(cartItem.id)}
                                            className="text-red-500 text-sm font-semibold hover:underline">Remove</button>
                                    </div>

                                </div>
                            })
                        }
                    </div>
                    {/* RIGHT SIDE */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 h-fit shadow-sm flex flex-col gap-4">
                        <h2 className="text-xl font-bold border-b border-slate-200 pb-3">Order summary</h2>
                        <div className="flex justify-between text-slate-600">
                            <span className="">Total items</span>
                            <span className="">{totalItems}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t border-slate-200 pt-3">
                            <span className="">Total price</span>
                            <span className="">₹{Number(totalPrice).toLocaleString("en-IN")}</span>
                        </div>
                        <button
                        onClick={()=>handleProceed()}
                        className="w-full bg-black text-white font-semibold py-3 rounded-xl hover:bg-vibrantOrange transition-colors">
                            {user ? "Proceed payment" : "Login to checkout"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart