import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../const';

const AddStudent = ({}: any) => {
	const navigate = useNavigate();
	type StudentForm = {
		fullName: string;
		email: string;
		department: string;
		phone: string;
		studentId: string;
		gender: 'MALE' | 'FEMALE' | '';
	};
	const [form, setForm] = useState<StudentForm>({
		fullName: '',
		email: '',
		phone: '',
		department: '',
		studentId: '',
		gender: 'MALE',
	});
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
	) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};
	const handleSubmit = async () => {
		const token = localStorage.getItem('token');

		const res = await fetch(API_URL + '/students', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify(form),
		});
		if (!res.ok) {
			const error = await res.json();
			console.log(error);
			return;
		}

		navigate('/students');
	};
	return (
		<div className=''>
			<Link
				className='mt-4 px-4 py-2 border fixed bottom-4 right-4 rounded bg-[#f1f1f1] cursor-pointer'
				to='/students'
			>
				Back to Students
			</Link>
			<h2 className='text-2xl font-bold mt-4'>Add Student</h2>
			<input
				type='text'
				name='fullName'
				onChange={handleChange}
				placeholder='Full Name'
				className='px-4 py-2 mt-4 bg-white border w-1/2'
			/>
			<br />
			<input
				type='email'
				name='email'
				placeholder='Email'
				onChange={handleChange}
				className='px-4 py-2 mt-4 bg-white border w-1/2'
			/>
			<div className='flex mt-4 gap-4'>
				<input
					type='text'
					name='department'
					onChange={handleChange}
					className='px-4 py-2 bg-white border'
					placeholder='Department'
				/>
				<select
					name='gender'
					className='px-4 py-2 bg-white border'
					onChange={handleChange}
					value={form.gender}
				>
					<option value='' disabled>
						Select gender
					</option>
					<option value='MALE'>MALE</option>
					<option value='FEMALE'>FEMALE</option>
				</select>
			</div>
			<div className='flex mt-4 gap-4'>
				<input
					type='text'
					name='studentId'
					placeholder='Student ID'
					onChange={handleChange}
					className='px-4 py-2 bg-white border'
				/>
				<input
					type='text'
					name='phone'
					placeholder='Phone'
					onChange={handleChange}
					className='px-4 py-2 bg-white border'
				/>
			</div>

			<button
				className='bg-[#509cdb] text-white px-9 py-2 rounded transition-colors mt-6'
				onClick={handleSubmit}
			>
				Add Student
			</button>
		</div>
	);
};

export default AddStudent;
