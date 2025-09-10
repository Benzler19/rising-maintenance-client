import React, { useEffect } from "react"

const Loading = (props) => {
  const { show } = props
  useEffect(() => {}, [show])

  return show ? (
    <>
      <div
        className="flex justify-content-center align-items-center"
        style={{ width: "100%", minHeight: "100%", zIndex: 2000, backgroundColor: "rgba(255, 255, 255, 0.4)", position: "absolute" }}
      ></div>
    </>
  ) : (
    <>
      <div
        style={{
          margin: "0",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "red",
        }}
      ></div>
    </>
  )
}

export default Loading
