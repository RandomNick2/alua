import { useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <header className="h-16 px-8 flex items-center justify-end border-b border-gray-200 bg-white">
      <button
        onClick={handleLogout}
        className="bg-[#509cdb] hover:bg-[#3d8bcf] text-white text-sm px-5 py-2 rounded-lg transition-colors"
      >
        Log out
      </button>
    </header>
  )
}

export default Header