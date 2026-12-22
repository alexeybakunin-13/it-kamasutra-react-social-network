import Sidebar from './Sidebar';
import { connect } from 'react-redux';


let mapStateToProps = (state) => {
    return {
        pictures: state?.dialogsPage?.dialogsProfilePictures || [],
        dialogs: state?.dialogsPage?.dialogs || []
    }
}


const SidebarContainer = connect(mapStateToProps) (Sidebar)


export default SidebarContainer
