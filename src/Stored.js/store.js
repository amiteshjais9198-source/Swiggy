import { configureStore } from "@reduxjs/toolkit";
import cartreducer from "./slicer"

export const store =configureStore({
   reducer:{
     cartslice:cartreducer,
   }
})
   