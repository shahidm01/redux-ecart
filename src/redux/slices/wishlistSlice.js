import { createSlice } from "@reduxjs/toolkit"

const wishlistSlice= createSlice({
    name:"wishlist",
    initialState:[],
    reducers:{
        addToWishlist:(state,actionFromView)=>{
            state.push(actionFromView.payload)

        },
        removeItem:(state,actionFromWhishlist)=>{
            return state.filter(item=>item.id!=actionFromWhishlist.payload)
        }

    },


})

export const {addToWishlist,removeItem} = wishlistSlice.actions
export default wishlistSlice.reducer