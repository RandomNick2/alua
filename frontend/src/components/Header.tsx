import { useNavigate } from 'react-router-dom'

interface HeaderProps {
  onMenuToggle?: () => void
}

const Header = ({ onMenuToggle }: HeaderProps) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <header className="h-16 px-4 sm:px-8 flex items-center justify-between border-b border-gray-200 bg-white">
      <button
        onClick={onMenuToggle}
        className="lg:hidden text-gray-600 hover:text-gray-800 p-2 -ml-2"
      >
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
        </svg>
      </button>

      <div className="flex-1" />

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
