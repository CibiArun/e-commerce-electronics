import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from "../features/products/ProductsSlice"
import products from "../../products";
import cartReducer from "../features/cart/cartSlice"


export const store = configureStore({
    reducer:{
        cart: cartReducer,
        products:ProductReducer,
    }
})
