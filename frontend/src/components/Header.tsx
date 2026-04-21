import { useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="p-4 flex items-center justify-between">
      <button
        onClick={handleLogout}
        className="bg-[#509cdb] text-white px-9 py-2 rounded transition-colors fixed right-4 top-4 "
      >
        Log out
      </button>
    </div>
  )
}

export default Header