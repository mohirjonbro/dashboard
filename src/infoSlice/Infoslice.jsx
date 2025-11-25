import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    value: [],
}

const url = "https://691c956b3aaeed735c916984.mockapi.io/students"

export const infoSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        addUser: (state, action) => {
            state.value = [action.payload]
            axios.post(url, state.value[0])
        },
        deleteUser: (state, action) => {
            axios.delete(`${url}/${action.payload}`)
        },
        editUser: (state, action) => {
            axios.put(`${url}/${action.payload.id}`, action.payload)
        }
    }
})

export const { addUser, deleteUser, editUser } = infoSlice.actions

export default infoSlice.reducer