import { store } from "@/reduc/store"

export type AppInitialState = {
    isAsideActive :boolean
    isSidebarCollapsed: boolean; // Add this

}

export type AppRootState ={
    app:AppInitialState
}

export type AppDispatch = typeof store.dispatch;
