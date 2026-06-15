import { useEffect, useRef, useState } from 'react'

type UserRole = 'student' | 'teacher'

type Item = {
	id: number
	title: string
}

interface SearchProps {
	role: UserRole
	data: Item[]
	placeholder?: string
	onSelect?: (item: Item) => void
}

export function SearchInput({
	role,
	data,
	placeholder,
	onSelect,
}: SearchProps) {
	const [query, setQuery] = useState('')
	const [debounced, setDebounced] = useState('')
	const inputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		const timer = setTimeout(() => setDebounced(query), 300)
		return () => clearTimeout(timer)
	}, [query])

	const filtered = data.filter(item =>
		item.title.toLowerCase().includes(debounced.toLowerCase()),
	)

	const handleFocus = () => {
		const input = inputRef.current
		if (!input) return
		const length = input.value.length
		input.setSelectionRange(length, length)
	}

	return (
		<div className='relative w-full mt-4 max-w-md'>
			<div className='relative'>
				<svg
					className='absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
					/>
				</svg>
				<input
					ref={inputRef}
					value={query}
					onChange={e => setQuery(e.target.value)}
					onFocus={handleFocus}
					placeholder={
						placeholder ||
						(role === 'student' ? 'Search students...' : 'Search teachers...')
					}
					className='w-full rounded-lg pl-10 pr-4 py-2.5 bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all shadow-sm'
				/>
			</div>
			{debounced.trim() !== '' && (
				<ul className='absolute z-10 w-full mt-1 max-h-60 overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg'>
					{filtered.length > 0 ? (
						filtered.map(item => (
							<li
								key={item.id}
								onClick={() => onSelect?.(item)}
								className='cursor-pointer px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors'
							>
								{item.title}
							</li>
						))
					) : (
						<li className='px-4 py-2.5 text-sm text-gray-400'>Nothing found</li>
					)}
				</ul>
			)}
		</div>
	)
}
