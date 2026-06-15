import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

export default function MainLayout() {
	const [sidebarOpen, setSidebarOpen] = useState(false)

	return (
		<div className='min-h-screen flex bg-gray-50'>
			{sidebarOpen && (
				<div
					className='fixed inset-0 bg-black/40 z-30 lg:hidden'
					onClick={() => setSidebarOpen(false)}
				/>
			)}

			<div className={`fixed inset-y-0 left-0 z-40 transform transition-transform duration-200 lg:relative lg:translate-x-0 ${
				sidebarOpen ? 'translate-x-0' : '-translate-x-full'
			}`}>
				<Sidebar onClose={() => setSidebarOpen(false)} />
			</div>

			<div className='flex-1 flex flex-col min-w-0'>
				<Header onMenuToggle={() => setSidebarOpen(true)} />
				<main className='flex-1 p-4 sm:p-6 lg:p-8'>
					<Outlet />
				</main>
			</div>
		</div>
	)
}
