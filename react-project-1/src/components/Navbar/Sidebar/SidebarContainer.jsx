import Sidebar from './Sidebar';
import { connect } from 'react-redux';

/*
const SidebarContainer = () => {

    return (

        <StoreContext.Consumer>{(store) => {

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

        }}</StoreContext.Consumer>
    )
}
*/

let mapStateToProps = (state) => {
    return {
        pictures: state?.dialogsPage?.dialogsProfilePictures || [],
        dialogs: state?.dialogsPage?.dialogs || []
    }
}


const SidebarContainer = connect(mapStateToProps) (Sidebar)


export default SidebarContainer
