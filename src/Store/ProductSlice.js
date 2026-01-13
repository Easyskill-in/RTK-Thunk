import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const fetchProduct = createAsyncThunk("Product/fetchProduct", async () => {
    try {

        const res = await axios.get("https://fakestoreapi.com/products")
        return res.data;
    } catch (error) {
        return error.message
    }
})

const ProductSlice = createSlice({
    name: "Product",
    initialState: {
        product: [],
        loading: false,
        error: null
    },
    extraReducers: (builder) => {
        builder.addCase(fetchProduct.pending, (state) => {
            state.loading = true;
            state.error = null
        }).addCase(fetchProduct.fulfilled, (state, action) => {
            state.loading = false;
            state.product = action.payload;
        }).addCase(fetchProduct.rejected, (state, action) => {
            state.error = "Error : " + action.payload
        })
    }
})

export { fetchProduct }


export default ProductSlice.reducer