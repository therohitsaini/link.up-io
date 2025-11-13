import { Fragment } from 'react'
import './App.css'
import Login from './component/pages/userInfo/Login';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomeRoot from './component/pages/HomeRoot/HomeRoot';
import RegisterationsForm from './component/pages/userInfo/RegisterationsForm';
import Sidebar from './component/pages/SideBar/SideBar';
import Chat from './component/pages/RenderPages/Chat';
import Friend from './component/pages/RenderPages/Friend';
import IoChatRoom from './component/pages/RenderPages/Io-ChatRoom';


function App() {

  return (
    <Fragment>
      <BrowserRouter>
        <Routes >
          <Route path="/" element={<Login />} />
          <Route path="/register/n" element={<RegisterationsForm />} />
          <Route path="/home" element={<HomeRoot />} />
          <Route path="/sidebar" element={<Sidebar />}>
            <Route index element={<Navigate to="chats" replace />} />
            <Route path="chats" element={<Chat />} />
            <Route path="friends" element={<Friend />} />
            <Route path="io-chat-room" element={< IoChatRoom   />} />

            
           
          </Route>
        </Routes>
      </BrowserRouter>

    </Fragment>
  )
}

export default App
