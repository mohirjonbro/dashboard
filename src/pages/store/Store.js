import { configureStore } from '@reduxjs/toolkit'
import { infoSlice } from '../../infoSlice/Infoslice'

export const store = configureStore({
  reducer: {
    users:  infoSlice
  }
})
