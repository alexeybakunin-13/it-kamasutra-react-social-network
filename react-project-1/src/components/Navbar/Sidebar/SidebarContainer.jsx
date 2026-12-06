import React from 'react';
import StoreContext from '../../../StoreContext';
import Sidebar from './Sidebar';


const SidebarContainer = () => {

    return (

        <StoreContext.Consumer> {

            (store) => {

                const state = store.getState()

                const pictures = state?.dialogsPage?.dialogsProfilePictures || []

                const dialogs = state?.dialogsPage?.dialogs || []

                //let sidebarPictureElemens = pictures
                //    .map(f => <FriendsPicturesList friendsPicturesList={f.picture}/>)

                //let sidebarNameElemens  = dialogs
                //    .map(n => <FriendsNameList friendsNameList={n.name}/>)

                return (
                    <Sidebar 
                        pictures = {pictures}
                        dialogs = {dialogs}
                    
                    />
                )
    
            }
        }

        </StoreContext.Consumer>
    )
}

export default SidebarContainer
