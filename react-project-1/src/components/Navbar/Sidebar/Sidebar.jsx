import React from 'react';
import s from './Sidebar.module.css';
import FriendsNameList from './FriendsList/FriendsNameList';
import FriendsPicturesList from './FriendsPicturesList/FriendsPicturesList';


const Sidebar = (props) => {

    let sidebarPictureElemens = props.pictures
        .map(f => <FriendsPicturesList friendsPicturesList={f.picture}/>)

    let sidebarNameElemens  = props.dialogs
        .map(n => <FriendsNameList friendsNameList={n.name}/>)

    return (
        <div className={s.sideBar}>

            <h3 className={s.nameOfSidebar}>My friends</h3>

            <div className={s.friendsList}>

                <div className={s.friendsListPictures}>

                    {sidebarPictureElemens} 

                </div>

                <div className={s.friendsListName}>

                    {sidebarNameElemens}
                
                </div>

            </div>

        </div>
    )
}

export default Sidebar
