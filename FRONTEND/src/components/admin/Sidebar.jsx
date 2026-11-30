import React from 'react'

const Sidebar = () => {
  return (
    <div className='w-full min-h-screen bg-brand-primary py-4 px-8 space-y-4'>
      <div className='flex items-center gap-2'>
        <div className='py-1 px-2 bg-brand-secondary rounded-md font-bold text-white'>
          S
        </div>
        <div className='text-white font-bold'>
          SHOP
          <span className='text-brand-accent'>
            _NEST
          </span>
        </div>
        <div className='text-sm text-text-secondary font-semibold'>
          admin
        </div>
      </div>
      <div className='space-y-2'>
        <h4 className='text-sm text-text-secondary'>MENU</h4>
        <div className='space-y-2'>
          <div className='flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all'>
            <div className='w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white'></div>
            Dashboard
          </div>
          <div className='flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all'>
            <div className='w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white'></div>
            Products
          </div>
          <div className='flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all'>
            <div className='w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white'></div>
            Categories
          </div>
          <div className='flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all'>
            <div className='w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white'></div>
            Orders
          </div>
          <div className='flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all'>
            <div className='w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white'></div>
            Customers
          </div>
          <div className='flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all'>
            <div className='w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white'></div>
            Coupons
          </div>
          <div className='flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all'>
            <div className='w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white'></div>
            Settings
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar