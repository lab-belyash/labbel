import Link from 'next/link'
import Logo from './UI/logo'
import { CircleUser, Search } from 'lucide-react'

function Header() {
	return (
		<header className='h-20 w-screen bg-white sm:h-24 lg:h-32'>
			{/* Creating a container for the header */}
			<div className='container mx-auto grid grid-flow-col justify-between px-4 sm:px-6 lg:px-8 xl:px-12'>
				{/* Logo */}
				<Link href='/' aria-label='Лаборатория Беляш — главная'>
					<Logo className='h-20 w-20 hover:cursor-pointer sm:h-24 sm:w-24 lg:h-32 lg:w-32' />
				</Link>
				{/* Icons */}
				<div className='grid grid-flow-col place-content-center gap-4'>
					<CircleUser aria-hidden='true' className='h-10 w-10 cursor-pointer stroke-2 text-first transition-colors duration-300 hover:text-second' />
					<Search aria-hidden='true' className='h-10 w-10 cursor-pointer stroke-2 text-first transition-colors duration-500 hover:text-second' />
				</div>
			</div>
		</header>
	)
}

export default Header
