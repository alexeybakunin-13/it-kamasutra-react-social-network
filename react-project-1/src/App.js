import React from 'react' 
import logo from './logo.svg';
import './App.css';
import Header from './components/Header/Header';
import Navbar from './components/Navbar/Navbar';
import Profile from './components/Profile/Profile';
import Dialogs from './components/Dialogs/Dialogs';
import News from './components/News/News';
import Music from './components/Music/Music';
import Settings from './components/Settings/Settings';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
//import Sidebar from './components/Navbar/Sidebar/Sidebar';
import FriendsList from './components/Navbar/Sidebar/FriendsList/FriendsNameList';
import DialogsContainer from './components/Dialogs/DialogsContainer';
import SidebarContainer from './components/Navbar/Sidebar/SidebarContainer';


const App = (props) => {

  	return (
		<BrowserRouter>

			<div className='app-wrapper'>
			
				<Header />
				
				<Navbar />

				<div className='app-wrapper-content-2'>

					{/*<Sidebar element={SidebarContainer} 
						state={props.state.dialogsPage} />*/}
						<SidebarContainer />
				</div>

					
				<div className='app-wrapper-content'>

					<Routes>

						<Route path='/dialogs' element={<DialogsContainer
								/*store={props.store}*/ 
							/>}
						/>

						<Route path='/profile' element={<Profile 
								/*store={props.store}*/
							/>}
						/>

						<Route path='/news' element={<News />}/>

						<Route path='/music' element={<Music />}/>

						<Route path='/settings' element={<Settings />}/>

					</Routes>

				</div>

			</div>
		
		</BrowserRouter>
  	);
}

		

/*
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          IT-Kamasutra.com <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React 
        </a>
      </header>
    </div>
  );
}
*/
export default App;