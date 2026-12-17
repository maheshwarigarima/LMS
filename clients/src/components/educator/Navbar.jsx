
import React from 'react'
import { assets } from '../../assets/assets'
import { UserButton, useUser } from '@clerk/react'
import { Link } from 'react-router-dom'

const NavBar = () => {

  const { user } = useUser()

  return (
    <div className='flex items-center justify-between px-4 md:px-8 border-b border-gray-500 py-3'>

      {/* Logo */}
      <Link to='/'>
        <img
          src={assets.logo}
          alt='logo'
          className='w-28 lg:w-32'
        />
      </Link>

      {/* User Details */}
      <div className='flex items-center gap-3'>

        <p className='text-sm md:text-base'>
          Hi! {user ? user.fullName : 'Developers'}
        </p>

        {user ? (
          <UserButton />
        ) : (
          <img
            src={assets.profile_img}
            alt='profile'
            className='w-8 h-8 rounded-full object-cover'
          />
        )}

      </div>

    </div>
  )
}

export default NavBar
