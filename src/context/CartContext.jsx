import { createContext,useContext,useState,useEffect } from "react";

const CartContext = createContext();

export const useCartContext = ()=>{
    return useContext(CartContext)
}

export const CartContextProvider = ({children}) => {

    const [cartItems, setCartItems] = useState(()=>{
        const storedItems = localStorage.getItem("cartItems")
        return storedItems ? JSON.parse(storedItems) : [];
    });
    
    useEffect(()=>{
        localStorage.setItem("cartItems",JSON.stringify(cartItems))
    },[cartItems])


    const addToCart = (product)=>{
        const alreadyInCart = cartItems.find((item)=> item.id === product.id )

        if(alreadyInCart){
            const addQuantity = cartItems.map((item)=>{
                return item.id === product.id ? {...item,quantity:item.quantity + 1} : item
            });
            setCartItems(addQuantity)

        }else{
            setCartItems([...cartItems,{...product,quantity:1}])
        }
    }

    const decreaseQuantity = (id)=>{
        const targetItem = cartItems.find((item)=>item.id === id);
        if(targetItem.quantity === 1){
            removeFromCart(id)
        }else{
            const reduceQuantity = cartItems.map((item)=>{
                return item.id === id ? {...item,quantity:item.quantity-1}:item
            })
            setCartItems(reduceQuantity)
            
        }
    }

    const removeFromCart = (id)=>{
       const updateCart =  cartItems.filter((item)=> item.id !== id);
       setCartItems(updateCart);
    }

    const clearCart = ()=> setCartItems([])

    let totalItems = 0
    let totalPrice = 0

    for(let item of cartItems){
        totalItems = totalItems + item.quantity;
        totalPrice = totalPrice + item.quantity * item.price;
    }

  return (
    <CartContext.Provider value={{
        addToCart,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartItems,
        setCartItems,
        totalItems,
        totalPrice,
        }}>
        {children}
    </CartContext.Provider>
  )
}

export default CartContext