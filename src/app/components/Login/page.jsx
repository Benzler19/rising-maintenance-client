"use client"
import { useState } from "react"
import "./style.css"
import { AuthConsumer } from "../../role-access/authContext"
import Image from "next/image"
function Login() {
  const [state, setState] = useState({
    username: "",
    password: "",
  })
  const loaderProp = ({ src }) => {
    return src
  }
  return (
    <AuthConsumer>
      {({ _handleLogin }) => (
        <div className="container">
          <div className="container-login">
            <div className="wrap-login pt-5">
              <form
                className="login-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  _handleLogin(state)
                }}
              >
                <span className="login-form-title "> Rising MA </span>
                <span className="login-form-title p-3">
                  <Image
                    src="/image/tools.png"
                    width={100}
                    height={100}
                    alt=""
                    className="pb-3"
                    loader={loaderProp}
                    unoptimized
                    priority
                    style={{ width: "auto", height: "100" }}
                  />
                </span>

                <div className="wrap-input">
                  <input
                    className={state.username !== "" ? "has-val input" : "input"}
                    type="input"
                    value={state.username}
                    onChange={(e) => setState({ ...state, username: e.target.value })}
                  />
                  <span className="focus-input" data-placeholder="Username / ชื่อผู้ใช้งาน"></span>
                </div>

                <div className="wrap-input">
                  <input
                    className={state.password !== "" ? "has-val input" : "input"}
                    type="password"
                    value={state.password}
                    onChange={(e) => setState({ ...state, password: e.target.value })}
                  />
                  <span className="focus-input" data-placeholder="Password / รหัสผ่าน"></span>
                </div>

                <div className="container-login-form-btn">
                  <button type="submit" className="login-form-btn">
                    Login
                  </button>
                </div>

                <div className="text-center">
                  {/* <span className="txt1">ยังไม่มีผู้ใช้งาน? </span> */}
                  {/* <a className="txt2" href="#">
                    สมัครรหัสผ่าน
                  </a> */}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </AuthConsumer>
  )
}

export default Login
