"use client"
import React, { useState, useEffect } from "react"
import Swal from "sweetalert2"
import jwt_decode from "jwt-decode"
import { AuthProvider } from "../../role-access/authContext"
import Authoring from "./Authoring"
import { UserModel } from "../../models"
// import { token } from "../../config/access-token"

const user_model = new UserModel()

const Auth = (props) => {
  const [state, setState] = useState({
    authcertifying: true,
    authenticated: false,
    permissions: [],
    user: {},
  })

  useEffect(() => {
    _initiateAuthentication()
  }, [])

  const _checkLogin = async ({ username, password }) => {
    const res_login = await user_model.checkLogin({ username, password })
    if (res_login.require === false) {
      setState({
        ...state,
        authcertifying: false,
      })
      Swal.fire({
        title: "ไม่สามารถล็อคอินได้ !",
        text: "คำขอเกิดข้อผิดพลาด",
        icon: "error",
      })
    } else if (res_login.data.length === 0) {
      setState({
        ...state,
        authcertifying: false,
      })
      Swal.fire({
        title: "ไม่สามารถล็อคอินได้ !",
        text: "โปรดตรวจสอบชื่อผู้ใช้และรหัสผ่านของคุณ",
        icon: "warning",
      })
    } else {
      try {
        localStorage.setItem("x-access-token", res_login.x_access_token)
        localStorage.setItem("session-user", JSON.stringify(res_login.data[0]))
        localStorage.setItem("p", password)
        localStorage.setItem("school_table_uuid", res_login.school_table_uuid)
        // token["x-access-token"] = res_login.x_access_token
        const { permissions } = jwt_decode(res_login.permissions_token);
        setState({
          ...state,
          authcertifying: false,
          authenticated: true,
          permissions: permissions || [],
          user: res_login.data[0],
        })
      } catch (e) {
        setState({
          ...state,
          authcertifying: false,
        })
        console.log("_checkLogin ", e)
      }
    }
  }

  const _initiateAuthentication = () => {
    try {
      const serialized = localStorage.getItem("session-user")
      const password = localStorage.getItem("p")
      if (serialized) {
        const { username } = JSON.parse(serialized)
        _checkLogin({ username, password })
      } else {
        setState({
          ...state,
          authcertifying: false,
        })
      }
    } catch (e) {
      setState({
        ...state,
        authcertifying: false,
      })
      localStorage.clear()
      console.log("_initiateAuthentication ", e)
    }
  }

  const _handleLogin = (data) => {
    if (!state.authcertifying) {
      setState({
        ...state,
        authcertifying: true,
      })
      _checkLogin(data)
    }
  }

  const _handleLogout = () => {
    try {
      localStorage.clear()
      window.location.reload()
    } catch (e) {
      console.log("_handleLogout ", e)
    }
  }

  return (
    <AuthProvider
      value={{
        ...state,
        _handleLogin: _handleLogin,
        _handleLogout: _handleLogout,
        _initiateAuthentication: _initiateAuthentication,
      }}
    >
      {state.authcertifying ? <Authoring /> : props.children}
    </AuthProvider>
  )
}

export default Auth
