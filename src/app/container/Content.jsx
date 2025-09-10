"use client"
import React, { Suspense, createContext, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import Box from "@mui/material/Box"

export const userContext = createContext(1)
const TheContent = (props) => {
  const { PERMISSIONS, USER } = props
  const pathname = usePathname()
  const router = useRouter()
  const _currentPath = pathname.replace("/view/", "").replace(/\//g, "")
  const pagePermission = PERMISSIONS.filter((item)=>item.menu_group==_currentPath)
  useEffect(() => {
    const currentPath = pathname.replace("/view/", "").replace(/\//g, "")
    const hasPermission = PERMISSIONS.find((item) => item.menu_name_en === currentPath && item.permission_view)
    const hasPage = PERMISSIONS.some((item) => item.menu_name_en === currentPath)
    if (!hasPage && currentPath != "dashboard/" && currentPath != "unauthorized" && currentPath != "404") {
      router.push("/view/404")
    }
    else if (!hasPermission && currentPath != "unauthorized/" && currentPath != "404" && currentPath != "dashboard") {
      router.push("/view/unauthorized")
    }
     
  }, [pathname])
  
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        pl: 4,
        pr: 2,
        pt: 1,
        height: "100%",
        width: { sm: `calc(100% - ${props.drawerWidth}px)` },
        marginLeft: { sm: `${props.drawerWidth}px` },
        background: `linear-gradient(
                      to bottom,
                      #04133C 0%,
                      #04133C 60%,
                      #d2d2d2 60%,
                      #d2d2d2 100%
                    )`, 
      }}
    >
      <userContext.Provider value={{ USER, PERMISSIONS:pagePermission }}>{props.children}</userContext.Provider>
    </Box>
  )
}

export default TheContent
