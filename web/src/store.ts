import { configureStore } from '@reduxjs/toolkit'

import fullscreenOverlayReducer from './reducers/fullscreenOverlayReducer'
import mapReducer from './reducers/mapReducer'
import overlaysReducer from './reducers/overlaysReducer'
import projectsReducer from './reducers/projectsReducer'
import shopReducer from './reducers/shopReducer'

export default configureStore({
  reducer: {
    overlays: overlaysReducer,
    shop: shopReducer,
    map: mapReducer,
    project: projectsReducer,
    fullscreenOverlay: fullscreenOverlayReducer,
  },
})
