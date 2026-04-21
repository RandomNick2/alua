import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../const';

const AddTeacher = ({}: any) => {
	const navigate = useNavigate();
	type TeacherForm = {
		fullName: string;
		email: string;
		password: string;
		subject: string;
		phone: string;
		class: string;
		gender: 'MALE' | 'FEMALE' | '';
	};
	const [form, setForm] = useState<TeacherForm>({
		fullName: '',
		email: '',
		password: '',
		phone: '',
		subject: '',
		class: '',
		gender: 'MALE',
	});

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
	) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async () => {
		const token = localStorage.getItem('token');
		const res = await fetch(API_URL + '/teachers', {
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

		navigate('/teachers');
	};

	return (
		<div>
			<Link
				className='mt-4 px-4 py-2 border fixed bottom-4 right-4 rounded bg-[#f1f1f1] cursor-pointer'
				to='/teachers'
			>
				Back to Teachers
			</Link>
			<h2 className='text-2xl font-bold mt-4'>Add Teacher</h2>

			<input
				name='fullName'
				className='px-4 py-2 mt-4 bg-white border w-1/2'
				onChange={handleChange}
				placeholder='Full Name'
			/>
			<br />
			<input
				name='email'
				className='px-4 py-2 mt-4 bg-white border w-1/2'
				onChange={handleChange}
				placeholder='Email'
			/>
			<div className='flex mt-4 gap-4'>
				<input
					name='class'
					className='px-4 py-2 bg-white border '
					onChange={handleChange}
					placeholder='Class'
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
					name='phone'
					className='px-4 py-2 bg-white border'
					onChange={handleChange}
					placeholder='Phone'
				/>
				<input
					name='subject'
					className='px-4 py-2 bg-white border'
					onChange={handleChange}
					placeholder='Subject'
				/>
			</div>
			<button
				className='bg-[#509cdb] text-white px-9 py-2 rounded transition-colors mt-6'
				onClick={handleSubmit}
			>
				Add Teacher
			</button>
		</div>
	);
};

export default AddTeacher;
