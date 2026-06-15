import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchInput } from '../components/Search';
import StudentDescription from '../components/students/StudentDescription';
import { API_URL } from '../const';

const Students = () => {
	const [highlightedId, setHighlightedId] = useState<number | null>(null);
	const [students, setStudents] = useState<any[]>([]);

	const fetchStudents = async () => {
		const token = localStorage.getItem('token');
		const res = await fetch(API_URL + '/students', {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});
		const data = await res.json();
		if (Array.isArray(data)) {
			setStudents(data);
		}
	};

	useEffect(() => {
		fetchStudents();
	}, []);

	const searchData = students.map(student => ({
		id: student.id,
		title: student.fullName,
	}));

	return (
		<div>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
				<h1 className='text-xl sm:text-2xl font-bold text-gray-800'>Students</h1>
				<Link
					className='bg-[#509cdb] hover:bg-[#3d8bcf] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors shadow-sm text-center'
					to='/add-student'
				>
					+ Add Student
				</Link>
			</div>

			<SearchInput
				role='student'
				data={searchData}
				onSelect={student => {
					setHighlightedId(student.id);
					setTimeout(() => {
						setHighlightedId(null);
					}, 1000);
				}}
			/>

			<StudentDescription students={students} highlightedId={highlightedId} />
		</div>
	);
};

export default Students;
