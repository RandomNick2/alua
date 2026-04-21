import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

export default function MainLayout() {
	return (
		<div className='min-h-screen flex'>
			<Sidebar />
			<div className=''>
				<Header />
				<main className='p-6'>
					<Outlet />
				</main>
			</div>
		</div>
	)
}
