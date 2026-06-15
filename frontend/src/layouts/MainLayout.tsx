import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

export default function MainLayout() {
	return (
		<div className='min-h-screen flex bg-gray-50'>
			<Sidebar />
			<div className='flex-1 flex flex-col'>
				<Header />
				<main className='flex-1 p-8'>
					<Outlet />
				</main>
			</div>
		</div>
	)
}
