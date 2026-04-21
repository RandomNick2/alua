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
		<div className=''>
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
			<Link
				className='mt-4 px-4 py-2 border fixed bottom-4 right-4 rounded bg-[#f1f1f1] cursor-pointer'
				to='/add-student'
			>
				Add Student
			</Link>
		</div>
	);
};

export default Students;
