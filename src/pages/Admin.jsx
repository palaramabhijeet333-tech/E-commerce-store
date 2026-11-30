import { useState, useEffect } from "react"
import { supabase } from "../supabase";

const Admin = () => {
    const [activeTab, setActiveTab] = useState("products");
    const [products, setProducts] = useState([]);
    const [productsLoading, setproductsLoading] = useState(true);
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [category, setCategory] = useState("")
    const [stock_quantity, setStock_quantity] = useState("")
    const [image_url, setImage_url] = useState("")
    const [description, setDescription] = useState("")
    const [editingId, setEditingId] = useState(null)
    const [saving, setSaveing] = useState(false)


    const fetchProducts = async () => {
        setproductsLoading(true)
        try {
            const { data, error } = await supabase.from("Products").select("*").order("created_at", { ascending: false })
            if (error) throw error
            setProducts(data || [])
        } catch (e) {
            console.log(e.message || "there is a error while fetching products")
        } finally {
            setproductsLoading(false)
        }
    }

    const delectProduct = async (id) => {
        const confirmDelect = window.confirm("Are you sure you want to delect this product");
        if (!confirmDelect) return;
        try {
            const { error } = await supabase.from("Products").delete().eq("id", id)
            if(error) throw error
            setProducts(products.filter((item)=>item.id !== id))
        } catch (e) {
            alert("Failed to delect product", e.message)
        }
    }

    function startEditing(product) {
        setEditingId(product.id);
        setName(product.name);
        setPrice(product.price);
        setStock_quantity(product.stock_quantity);
        setCategory(product.category || "");
        setImage_url(product.image_url || "");
        setDescription(product.description || "");
    }

    function resetForm() {
        setEditingId(null);
        setName("");
        setPrice("");
        setStock_quantity("");
        setCategory("");
        setImage_url("");
        setDescription("");
    }

     async function handleSaveProducts(e){
        e.preventDefault();
        setSaveing(true)

        const productData = {
            name:name.trim(),
            price: Number(price),
            category: category.trim(),
            stock_quantity: Number(stock_quantity),
            image_url: image_url.trim(),
            description: description.trim(),
        }

        try {
            if(editingId){
                const {error} = await supabase.from("Products").update(productData).eq("id",editingId);
                if(error) throw error
            }else{
                const {error} = await supabase.from("Products").insert(productData);
                if(error) throw error
            }
            resetForm();
            fetchProducts();
        } catch (e) {
            alert("Error saving product:",e.message)
        }finally{
            setSaveing(false)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])
    return (
        <div className="min-h-screen bg-softWhite text-charcoalBlack py-8 px-4">
            <div className="max-w-5xl mx-auto"></div>
            <h1 className="text-3xl font-bold mb-6">
                Admin <span className="text-vibrantOrange">Dashboard</span>
            </h1>
            <div className="flex gap-4 border-b border-slate-200 pb-3">
                <button
                    onClick={() => setActiveTab("products")}
                    className={activeTab === "products" ? "tab-btn bg-black text-white" : "tab-btn bg-white text-black"}>
                    Manage products
                </button>
                <button
                    onClick={() => setActiveTab("orders")}
                    className={activeTab === "orders" ? "tab-btn bg-black text-white" : "tab-btn bg-white text-black"}>
                    Manage orders
                </button>
            </div>
            {activeTab === "products" && (
                <div className="flex flex-col gap-6">
                <form onSubmit={(e)=>handleSaveProducts(e)} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <h2 className="text-xl font-bold">
                        {editingId ? "Editing Product":"Add New Product"}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                        required
                        onChange={(e)=>setName(e.target.value)}
                        placeholder="Enter product name"
                        value={name}
                        type="text" className="p-2.5 border border-slate-300 rounded-xl" />
                        <input
                        required
                        onChange={(e)=>setPrice(e.target.value)}
                        placeholder="Enter product price"
                        value={price}
                        type="text" className="p-2.5 border border-slate-300 rounded-xl" />
                        <input
                        required
                        onChange={(e)=>setCategory(e.target.value)}
                        placeholder="Enter product category"
                        value={category}
                        type="text" className="p-2.5 border border-slate-300 rounded-xl" />
                        <input
                        required
                        onChange={(e)=>setStock_quantity(e.target.value)}
                        placeholder="Enter product quantity"
                        value={stock_quantity}
                        type="text" className="p-2.5 border border-slate-300 rounded-xl" />
                        <input
                        required
                        onChange={(e)=>setImage_url(e.target.value)}
                        placeholder="Enter product image url"
                        value={image_url}
                        type="text" className="p-2.5 border border-slate-300 rounded-xl"/>
                    </div>
                    <textarea
                    required
                    rows={3}
                    placeholder="Product Description"
                    className="p-2.5 border border-slate-300 rounded-xl"
                    onChange={(e)=>setDescription(e.target.value)}
                    name="" id=""></textarea>
                    <div className="flex gap-3">
                                <button
                                    disabled={saving}
                                    className="bg-black text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-vibrantOrange transition-colors disabled:opacity-50"
                                >
                                    {saving ? "Saving..." : editingId ? "Update Product" : "Add Product"}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="bg-slate-200 text-charcoalBlack px-6 py-2.5 rounded-xl font-semibold hover:bg-slate-300"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                </form>
                <div className="bg-white p-6 rounded-xl border border-slate-200">
                    <h2 className="text-xl font-bold pb-2">All products {products.length}</h2>
                    {
                        productsLoading ? (
                            <p className="text-slate-500">Loading products...</p>
                        ) : products.length === 0 ? (
                            <p className="text-slate-500">No products found...</p>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {
                                    products.map((item) => (
                                        <div key={item.id} className="flex items-center justify-between border border-slate-200 rounded-xl p-3">
                                            <div className="flex items-center gap-4">
                                                <img src={item.image_url} alt={item.name} className="w-15 h-15 object-fit rounded-lg bg-slate-100" />
                                            </div>
                                            <div className="text-center">
                                                <h3 className="font-bold text-lg">{item.name}</h3>
                                                <p className="text-sm text-slate-600">
                                                    ₹{Number(item.price).toLocaleString("en-IN")} • Stock:{" "}
                                                    <span className="font-semibold">{item.stock_quantity}</span> •{" "}
                                                    {item.category}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <button
                                            onClick={()=>startEditing(item.id)}
                                            className="bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-green-600">
                                                Edit
                                            </button>
                                            <button
                                            onClick={()=>delectProduct(item.id)}
                                            className="bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-600">
                                                Delect
                                            </button>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                        )
                    }
                </div>
                </div>
            )}
            {activeTab === "orders" && (
                <div className="bg-white p-6 rounded-xl border border-slate-200">
                    <p className="font-semibold">Orders section coming next</p>
                </div>
            )}
        </div>
    )
}

export default Admin