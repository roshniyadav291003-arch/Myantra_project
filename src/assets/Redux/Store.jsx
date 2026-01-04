

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from '../Redux/Slice.jsx'
     export const Store=configureStore({
        reducer:{
            cart:cartReducer,
        }
    })