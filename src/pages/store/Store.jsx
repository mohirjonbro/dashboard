import { configureStore } from "@reduxjs/toolkit";
import infoSlice from "../../infoSlice/Infoslice";

const store = configureStore({
    reducer: {
        user: infoSlice,
    },
})

export default store