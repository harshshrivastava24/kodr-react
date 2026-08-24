import { createSlice } from "@reduxjs/toolkit";

let counterSlice = createSlice({
    name: 'counter',
    initialState: {
        count: 0
    },

    reducers: {
        incrementCount: (state) => {
            state.count++
        },
        decrementCount: (state) => {
            state.count--
        },
    }
})


export const {incrementCount, decrementCount } = counterSlice.actions

export default counterSlice.reducer