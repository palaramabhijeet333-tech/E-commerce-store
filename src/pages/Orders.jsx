import { useState, useEffect } from "react"
import { supabase } from "../supabase"
import { useAuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Orders = () => {

  const [error, setError] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading,setLoading] = useState(true)
  const { user,loading:authLoading } = useAuthContext()

  useEffect(() => {
    async function FetchOrders() {
      authLoading(true)
      if (!user) return;
      setError(null)
      try {
        const { data, error } = await supabase.from("orders").select("*,order_items(*,Products(name,image_url))").eq("user_id", user.id).order("created_at", { ascending: false });
        if (error) throw error
        setOrders(data || [])
      } catch (e) {
        console.error(e || "failed to fetch orders")
        setError(e.message || "Failed to fetch orders")
      } finally {
        setLoading(false)
      }
    }
    FetchOrders()
  }, [user])

  if (authLoading) return <div className="min-h-screen bg-softWhite p-8 text-center">Loading your orders...</div>
  return (
    <div className="min-h-screen bg-softWhite text-charcoalBlack py-8 px-4">
      {/* CONTAINER */}
      <h1 className="text-3xl font-bold mb-6 ">
        My <span className="text-vibrantOrange">Orders</span>
      </h1>
      {error && <p className="text-red-500 font-semibold">{error}</p>}
      {
        orders.length === 0 ? (<div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-4">
          <p className="text-slate-600">You haven&apos;t placed any orders yet.</p>
          <Link
            to="/"
            className="inline-block bg-black text-white px-6 py-2 rounded-xl font-semibold hover:bg-vibrantOrange"
          >
            Start Shopping
          </Link>
        </div>) : (
          <div className="space-y-6">
            {
              orders.map((item) => {
                return <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4" key={item.id}>
                  <div className="flex flex-wrap justify-between items-center border-b border-slate-200 pb-3 gap-2">
                    <p className="text-sm text-slate-500">Order #{item.id}</p>
                    <p className="text-xs text-slate-400">{new Date(item.created_at).toLocaleDateString("en-IN")}</p>
                  </div>
                  <p className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-orange-100 text-vibrantOrange">{item.status}</p>
                  <p className="font-bold text-lg">₹{Number(item.total_amount).toLocaleString("en-IN")}</p>
                  <div className="space-y-3">
                    {
                      item.order_items.map((order) => (
                        <div key={order.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img
                              src={order.Products?.image_url}
                              alt={order.Products?.name}
                              className="w-12 h-12 object-cover rounded-lg bg-slate-100"
                            />
                            <div>
                              <p className="font-semibold">{order.Products?.name}</p>
                              <p className="text-xs text-slate-500">
                                Qty: {order.quantity} × ₹{order.price}
                              </p>
                            </div>
                          </div>
                          <p className="font-semibold">
                            ₹{(order.quantity * order.price).toLocaleString("en-IN")}
                          </p>
                        </div>
                      ))
                    }
                  </div>
                </div>

              })
            }
          </div>
        )
      }
    </div>
  )
}

export default Orders