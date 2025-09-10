import NextLayout from "./container/layout"
import Auth from "./components/auth/Auth"

import "./style"
import "./style.css"
export const metadata = {
  title: "Rising Maintenance",
  description: "Rising Maintenance wep application for maintenance and recheck the engine",
}
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="p-0 m-0">
        <Auth>
          <NextLayout>{children}</NextLayout>
        </Auth>
      </body>
    </html>
  )
}
