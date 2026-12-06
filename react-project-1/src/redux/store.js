//import Sidebar from "../components/Navbar/Sidebar/Sidebar"
import dialogsReducer from "./dialogs-reducer"
import profileReducer from "./profile-reducer"
import sidebarReducer from "./sidebar-reducer"



let store = {
    _state: {
        profilePage: {

            posts: [
                {id: 1, message: 'Hi, how are you?', likesCount: 0},
                {id: 2, message: "It's my first post", likesCount: 23},
                {id: 3, message: "Blabla", likesCount: 11},
                {id: 4, message: "Dada", likesCount: 11},
            ],

            newPostText: 'it-kamasutra.com',

        },

        dialogsPage: {

            dialogs: [
                {id: 1, name: 'Dimych'}, 
                {id: 2, name: 'Andrey'},
                {id: 3, name: 'Sveta'},
                {id: 4, name: 'Sasha'},
                {id: 5, name: 'Viktor'},
                {id: 6, name: 'Valera'},
            ],

            messages: [
                {id: 1, message: 'Hi'}, 
                {id: 2, message: 'How is your it-kamasutra'},
                {id: 3, message: 'Yo'},
                {id: 4, message: 'Yo'},
                {id: 5, message: 'Yo'},
                {id: 6, message: 'Yo'},
            ],

            newMessageBody: "",

            dialogsProfilePictures:[
                {id: 1, picture: 'https://avatars.mds.yandex.net/i?id=127f42c5e72972d12c7f4dd70c9c84dd0b56cbcf-12182650-images-thumbs&n=13'},
                {id: 2, picture: 'https://avatars.mds.yandex.net/i?id=23710bfad2bc903c6e7d1a43e8c380c8c2b840a2-5235436-images-thumbs&n=13'},
                {id: 3, picture: 'https://avatars.mds.yandex.net/i?id=897b88f3887ab89c40c4d7f2e8758c3547479114-5496540-images-thumbs&n=13'},
                {id: 4, picture: 'https://avatars.mds.yandex.net/i?id=9a92d29a0d06a5e04b192e34a5db0be10004d7db-9181330-images-thumbs&n=13'},
                {id: 5, picture: 'https://avatars.mds.yandex.net/i?id=c5b2d05a9a9a0c19482495058c56a9d72976c846-10128025-images-thumbs&n=13'},
                {id: 6, picture: 'https://avatars.mds.yandex.net/i?id=96ae959712b43bf8e82f6942e26ab259e3ab75d3-8486579-images-thumbs&n=13'}
            ],

        friends: [
                {id: 1, name: 'Dimych', picture: 'https://avatars.mds.yandex.net/i?id=127f42c5e72972d12c7f4dd70c9c84dd0b56cbcf-12182650-images-thumbs&n=13'}, 
                {id: 2, name: 'Andrey', picture: 'https://avatars.mds.yandex.net/i?id=23710bfad2bc903c6e7d1a43e8c380c8c2b840a2-5235436-images-thumbs&n=13'},
                {id: 3, name: 'Sveta', picture: 'https://avatars.mds.yandex.net/i?id=897b88f3887ab89c40c4d7f2e8758c3547479114-5496540-images-thumbs&n=13'},
                {id: 4, name: 'Sasha', picture: 'https://avatars.mds.yandex.net/i?id=9a92d29a0d06a5e04b192e34a5db0be10004d7db-9181330-images-thumbs&n=13'},
                {id: 5, name: 'Viktor', picture: 'https://avatars.mds.yandex.net/i?id=c5b2d05a9a9a0c19482495058c56a9d72976c846-10128025-images-thumbs&n=13'},
                {id: 6, name: 'Valera', picture: 'https://avatars.mds.yandex.net/i?id=96ae959712b43bf8e82f6942e26ab259e3ab75d3-8486579-images-thumbs&n=13'},
            ]
        
        },

        sidebar: {

        },
    },

    _callSubscriber() {
        console.log('State changed')
    },


        getState() {
        return this._state
    },

        subscribe(observer) {
        this._callSubscriber = observer
    },



    dispatch(action) {

        this._state.profilePage = profileReducer(this._state.profilePage, action)

        this._state.dialogsPage = dialogsReducer(this._state.dialogsPage, action)

        this._state.sidebar = sidebarReducer(this._state.sidebar, action)


        this._callSubscriber(this._state) 
        
    },

}


export default store;

window.store = store