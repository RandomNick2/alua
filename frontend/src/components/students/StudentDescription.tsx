import { useEffect, useRef } from 'react'

interface Props {
	students: any[]
	highlightedId: number | null
}

const StudentDescription = ({ students, highlightedId }: Props) => {
	const studentRefs = useRef<Record<number, HTMLTableRowElement | null>>({})

	useEffect(() => {
		if (highlightedId && studentRefs.current[highlightedId]) {
			studentRefs.current[highlightedId]?.scrollIntoView({
				behavior: 'smooth',
				block: 'center',
			})
		}
	}, [highlightedId])

	return (
		<div className='mt-6 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
			<table className='w-full text-left'>
				<thead>
					<tr className='bg-gray-50 border-b border-gray-100'>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Name</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Student ID</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Email</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Department</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Gender</th>
						<th className='px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Phone</th>
					</tr>
				</thead>

				<tbody className='divide-y divide-gray-50'>
					{students.map(student => (
						<tr
							key={student.id}
							ref={el => {
								studentRefs.current[student.id] = el
							}}
							className={`transition-colors hover:bg-gray-50 ${
								highlightedId === student.id ? 'bg-blue-50' : ''
							}`}
						>
							<td className='px-6 py-4'>
								<div className='flex items-center gap-3'>
									<img src='peopleicon.svg' alt='' className='w-8 h-8 rounded-full bg-gray-100 p-1' />
									<span className='text-sm font-medium text-gray-800'>{student.fullName}</span>
								</div>
							</td>
							<td className='px-6 py-4 text-sm text-gray-600'>{student.studentId}</td>
							<td className='px-6 py-4 text-sm text-gray-600'>{student.user?.email}</td>
							<td className='px-6 py-4 text-sm text-gray-600'>{student.department}</td>
							<td className='px-6 py-4'>
								<span className='text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-600'>
									{student.gender}
								</span>
							</td>
							<td className='px-6 py-4 text-sm text-gray-600'>{student.phone}</td>
						</tr>
					))}
				</tbody>
			</table>
			{students.length === 0 && (
				<div className='text-center py-12 text-gray-400'>No students found</div>
			)}
		</div>
	)
}

export default StudentDescription
