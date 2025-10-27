import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import CreatePost from './components/CreatePost';
import PostLists from './components/PostLists';
import { useState } from 'react';
import PostListProvider from './store/posts-list-store';
import {PostList} from './store/posts-list-store';
import WelcomeMessage from './components/WelcomeMessage';
import LoadingSpinner from './components/LoadingSpinner';
function App() {

  const [selectedTab, setSelectedTab] = useState('Home');

  return (
    <PostListProvider>
      <div className='app-container'>
        <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab}></Sidebar>
        <div className='content'>
          <Header></Header>
          {selectedTab === 'Home' ? <PostLists /> : <CreatePost />}
          <Footer></Footer>
        </div>
      </div> 
    </PostListProvider>
  )
}

export default App;