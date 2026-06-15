import { Outlet } from "react-router-dom"

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-[#152259] to-[#1e3a7a]">
      <Outlet />
    </div>
  )
}
