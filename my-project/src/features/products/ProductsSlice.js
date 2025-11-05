import { createSlice } from "@reduxjs/toolkit";
import products from "../../../products";


const initialState = {
    items: products,
    filteredItems: products,
    searchTerm: "",
    selectedCateogry : "All"
}

//Search Product and Search cateogry

const filterProducts = ( state ) =>{
    return state.items.filter((product) =>{
        const matchSearch = product.title.toLowerCase().includes(state.searchTerm.toLowerCase());
        const matchCategory = state.selectedCateogry === "All" || product.category === state.selectedCateogry
        return matchSearch  &&  matchCategory;
    })
}

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers:{
        setSearchterm:(state,action)=>{
            state.searchTerm = action.payload;
            state.filteredItems = filterProducts(state)
        },

        setSelectedCategory : (state,action) =>{
            state.selectedCateogry =action.payload;
            state.filteredItems = filterProducts(state)
        }
    }
})

export const { setSearchTerm, setSelectedCategory } =  productSlice.actions;
export default productSlice.reducer;