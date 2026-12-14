import { combineReducers, configureStore } from '@reduxjs/toolkit';
//import rootReducer from './reducers'; // твой корневой редьюсер
import profileReducer from "./profile-reducer";
import dialogsReducer from './dialogs-reducer';
import sidebarReducer from './sidebar-reducer';


let reducers = combineReducers({
    profilePage: profileReducer,
    dialogsPage: dialogsReducer,
    sidebar: sidebarReducer    
})

const store = configureStore({
    reducer: reducers
});

window.store = store

export default store
