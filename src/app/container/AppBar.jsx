"use client"
import { Avatar, AppBar } from "@mui/material"
import IconButton from "@mui/material/IconButton"
import MenuIcon from "@mui/icons-material/Menu"
import { Button } from "primereact"
import React, { useState, useEffect ,useContext } from 'react';
import 'primeicons/primeicons.css';
import  { ManageUserModal } from '../view/user-setting/components'
import { userContext } from "./Content"

function Header(props) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userModal,setUserModal] = useState(false);
  const [user,setUser] = useState(props.USER);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  function showUserModal(){
    setUserModal(true);
  }

  return (
    <AppBar
      position="relative"
      sx={{
        height: "2.66rem",
        width: { sm: `calc(100% - ${props.drawerWidth}px)` },
        ml: { sm: `${props.drawerWidth}px` },
        backgroundColor: "#ffffff",
      }}
    >
      <div className="flex flex-wrap h-full align-items-center ml-2 justify-content-between">
        <IconButton
          color="default"
          aria-label="open drawer"
          edge="start"
          onClick={() => {
            props.handleDrawerToggle()
          }}
          sx={{ ml: 2, mr: 2, display: { xs: "block", sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>
        <div className="flex justify-content-center align-content-center">
        <label className=" hidden sm:block text-color text-center mt-0">{currentTime.toLocaleTimeString() +"    "+ currentTime.toLocaleDateString()}</label>
        <i className="pi pi-calendar pl-2 hidden sm:block mt-0" style={{ color:"black",fontSize:'24px' }}></i>
        </div>
        <div className="flex">
          <div className="flex flex-column mr-2  p-1">
            <label className="text-xs text-right text-color">{props.USER.first_name}</label>
            <label className="text-xs text-color">{props.USER.role_name}</label>
          </div>
          <Avatar src="/image/user.png" alt="My Avatar" onClick={()=>showUserModal()} />
        </div>
      </div>
      <ManageUserModal
        style={{height:'0px'}}
        key="6"
        id={user.user_id}
        isShow={userModal}
        onClose={() => {
          setUserModal(false);
        }}
        onSave={() => {
          setUserModal(false);
        }}
      />
    </AppBar>

  )
}
export default Header
