import { NavLink } from 'react-router-dom'

export default function Sidebar() {
	return (
		<div className='bg-[#152259]'>
			<h1 className='text-2xl p-5 text-white'>LOGO</h1>
			<aside className='md:w-48 p-4  min-h-screen border-t'>
				<nav className='flex flex-col gap-2'>
					<NavLink
						className={({ isActive }) =>
							isActive
								? 'bg-[#509cdb] p-2 font-semibold hover:text-white text-white flex gap-2 rounded'
								: 'hover:bg-[#509cdb] p-2 font-semibold hover:text-white text-white flex gap-2 rounded'
						}
						to='/students'
					>
						<img src='teacher.svg' alt='' className='' />
						Students
					</NavLink>
					<NavLink
						className={({ isActive }) =>
							isActive
								? 'bg-[#509cdb] p-2 font-semibold hover:text-white text-white flex gap-2 rounded'
								: 'hover:bg-[#509cdb] p-2 font-semibold hover:text-white text-white flex gap-2 rounded'
						}
						to='/teachers'
					>
						<img src='teacher.svg' alt='' className='' />
						Teachers
					</NavLink>
				</nav>
			</aside>
		</div>
	)
}
