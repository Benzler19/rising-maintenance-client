import React from "react"
const ForbiddenPage = () => {
  const appStyle = {
    background: "#E3E3E3",
    display: "flex",
    height: "90vh",
    justifyContent: "center",
    alignItems: "center",
    color: "#474747",
    fontSize: "6rem",
    flexDirection: "column",
  }

  const txtStyle = {
    fontSize: "1.8rem",
  }

  const blinkStyle = {
    animationName: "blink",
    animationDuration: "1s",
    animationIterationCount: "infinite",
  }

  return (
    <div style={appStyle} className="border-round-xl">
      <div>403</div>
      <div style={txtStyle}>
        Forbidden No Permission for this page <span style={blinkStyle}>_</span>
      </div>
      <style>
        {`
          @import url("https://fonts.googleapis.com/css?family=Press+Start+2P");
          @keyframes blink {
            0% {
              opacity: 0;
            }
            49% {
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
            100% {
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  )
}

export default ForbiddenPage
