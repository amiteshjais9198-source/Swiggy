import { createSlice } from "@reduxjs/toolkit";


const cart = createSlice({
    name:'cartslice',
    initialState :{
        items:[],
        count:0,
    },
    reducers:{
        additems: (state,action)=>{
            // action me nope wala obj  aaya hoga ab hum usme ek quatity aur add kardege aur use 1 kar denge aur items array me push kar denge
            state.items.push({...action.payload,quantity:1});
            state.count++;
        },

        incrementitems:(state,action)=>{
            const element=state.items.find(items=>items.id==action.payload.id);
            element.quantity+=1;
            state.count++;

        },

        decrementitems:(state,action)=>{
            const element=state.items.find(items=>items.id==action.payload.id);
            if(element.quantity>1){
                element.quantity-=1;
            }
            else {
                state.items=state.items.filter(items=>items.id!=action.payload.id)
            }
            state.count--;
        }
    }
})

export const{additems,incrementitems,decrementitems}=cart.actions;
export default cart.reducer;