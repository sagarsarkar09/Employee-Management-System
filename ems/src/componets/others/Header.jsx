import React from 'react'

const Header = () => {

  return (
    <div className ='flex items-end justify-between'>
        <h1 className='text-2xl'>Hello <br/><span className='text-emerald-600 font-semibold'>Sagar</span></h1>
        <button className='text-white text-lg font-medium   rounded-small bg-red-600 border-2 border-emerald-600 rounded-full px-6 py-2'>Logout </button>
    </div>
  )
}

export default Header;