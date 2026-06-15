import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../const';

const LoginPage = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			const res = await fetch(API_URL + '/auth/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					email: email,
					password: password,
				}),
			});

			if (!res.ok) {
				throw new Error('Неверный email или пароль');
			}

			const data = await res.json();
			localStorage.setItem('token', data.access_token);
			navigate('/students');
		} catch (err) {
			setError(err instanceof Error ? err.message : 'An error occurred');
		}
	};

	return (
		<div className='bg-white/95 backdrop-blur-sm p-6 sm:p-8 w-full max-w-sm mx-4 rounded-2xl shadow-2xl flex flex-col'>
			<img src='AdminLog.svg' alt='' className='mx-auto w-16 h-16 sm:w-20 sm:h-20' />
			<h1 className='text-xl sm:text-2xl text-gray-800 font-bold text-center mt-4'>
				Welcome back
			</h1>
			<p className='text-gray-500 text-sm text-center mt-1'>
				Sign in to your account
			</p>

			<form onSubmit={handleSubmit} className='mt-6'>
				<div className='w-full'>
					<label className='text-sm text-gray-600 font-medium'>Email</label>
					<input
						type='email'
						value={email}
						onChange={e => setEmail(e.target.value)}
						placeholder='Enter your email'
						className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
					/>
				</div>

				<div className='w-full mt-4'>
					<label className='text-sm text-gray-600 font-medium'>Password</label>
					<input
						type='password'
						value={password}
						onChange={e => setPassword(e.target.value)}
						placeholder='Enter your password'
						className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
					/>
				</div>

				{error && (
					<p className='text-red-500 mt-3 text-center text-sm bg-red-50 py-2 rounded-lg'>
						{error}
					</p>
				)}

				<button
					type='submit'
					className='bg-[#509cdb] hover:bg-[#3d8bcf] text-white font-semibold text-base w-full py-3 rounded-lg mt-6 transition-colors shadow-md'
				>
					Log in
				</button>
			</form>
		</div>
	);
};

export default LoginPage;
