import React from 'react'

interface Props {
	teachers: any[]
	teacherRefs: React.MutableRefObject<Record<number, HTMLTableRowElement | null>>
}

const TeacherDescription = ({ teachers, teacherRefs }: Props) => {
	return (
		<div className='mt-6 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
			<table className='w-full text-left'>
				<thead>
					<tr className='bg-gray-50 border-b border-gray-100'>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Name</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Email</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Class</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Gender</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Phone</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Subject</th>
					</tr>
				</thead>
				<tbody className='divide-y divide-gray-50'>
					{teachers.map((teacher: any) => (
						<tr
							key={teacher.id}
							ref={el => { teacherRefs.current[teacher.id] = el }}
							className='transition-colors hover:bg-gray-50'
						>
							<td className='px-6 py-4'>
								<div className='flex items-center gap-3'>
									<img src='peopleicon.svg' alt='' className='w-8 h-8 rounded-full bg-gray-100 p-1' />
									<span className='text-sm font-medium text-gray-800'>{teacher.fullName}</span>
								</div>
							</td>
							<td className='px-6 py-4 text-sm text-gray-600'>{teacher.email || teacher.user?.email}</td>
							<td className='px-6 py-4 text-sm text-gray-600'>{teacher.class}</td>
							<td className='px-6 py-4'>
								<span className='text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-600'>
									{teacher.gender}
								</span>
							</td>
							<td className='px-6 py-4 text-sm text-gray-600'>{teacher.phone}</td>
							<td className='px-6 py-4'>
								<span className='text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-700'>
									{teacher.subject}
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			{teachers.length === 0 && (
				<div className='text-center py-12 text-gray-400'>No teachers found</div>
			)}
		</div>
	)
}

export default TeacherDescription
