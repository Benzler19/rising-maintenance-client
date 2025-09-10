"use client"
import React, { useState, createContext } from "react"
import AppBar from "./AppBar"
import Sidebar from "./Drawer"
import Content from "./Content"
import CssBaseline from "@mui/material/CssBaseline"
import { AuthConsumer } from "../role-access/authContext"
import Box from "@mui/material/Box"
const Login = React.lazy(() => import("../components/Login/page"))

export const DrawerWidth = createContext()
function TheLayout(props) {
  const [drawerWidth, setDrawerWidth] = useState(140)
  const { window } = props
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const container = window !== undefined ? () => window().document.body : undefined

  return (
    <AuthConsumer>
      {({ authenticated, user, permissions }) =>
        authenticated ? (
          <Box>
            <CssBaseline />
            <Sidebar
              drawerWidth={drawerWidth}
              mobileOpen={mobileOpen}
              handleDrawerToggle={handleDrawerToggle}
              sx={{
                backgroundColor: "#1231",
              }}
              USER={user}
              PERMISSIONS={permissions}
            />
            <AppBar drawerWidth={drawerWidth} handleDrawerToggle={handleDrawerToggle} PERMISSIONS={permissions} USER={user} />

            <Content drawerWidth={drawerWidth} PERMISSIONS={permissions} USER={user}>
              {props.children}
            </Content>
          </Box>
        ) : (
          <Login />
        )
      }
    </AuthConsumer>
  )
}
export default TheLayout
