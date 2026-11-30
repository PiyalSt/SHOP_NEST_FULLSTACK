import React from 'react'
import { TiArrowSortedUp } from 'react-icons/ti'

const Dashboard = () => {
  return (
    <div className='w-full py-4 px-8 space-y-10'>
      <div>
        <h2 className='text-3xl text-text-primary font-bold'>Dashboard Overview</h2>
        <p className='text-sm text-text-secondary'>Welcome back! Here's what's happening with SHOP_NEST today.</p>
      </div>
      <div className='w-full flex items-center justify-between gap-10'>
        <div className='w-full py-4 px-8 bg-white rounded-md shadow space-y-2'>
          <h4 className='text-sm text-text-secondary'>Total Revenue</h4>
          <h2 className='text-2xl font-bold text-text-primary'>$282,590</h2>
          <p className='flex items-center text-sm gap-1 text-text-secondary'>
            <span className='flex items-end text-sm text-green-400'>
              <TiArrowSortedUp className='text-xl' />
              12.5%
            </span>
            vs last month
          </p>
        </div>
        <div className='w-full py-4 px-8 bg-white rounded-md shadow space-y-2'>
          <h4 className='text-sm text-text-secondary'>Total Orders</h4>
          <h2 className='text-2xl font-bold text-text-primary'>$282,590</h2>
          <p className='flex items-center text-sm gap-1 text-text-secondary'>
            <span className='flex items-end text-sm text-green-400'>
              <TiArrowSortedUp className='text-xl' />
              12.5%
            </span>
            vs last month
          </p>
        </div>
        <div className='w-full py-4 px-8 bg-white rounded-md shadow space-y-2'>
          <h4 className='text-sm text-text-secondary'>Total Customers</h4>
          <h2 className='text-2xl font-bold text-text-primary'>$282,590</h2>
          <p className='flex items-center text-sm gap-1 text-text-secondary'>
            <span className='flex items-end text-sm text-green-400'>
              <TiArrowSortedUp className='text-xl' />
              12.5%
            </span>
            vs last month
          </p>
        </div>
        <div className='w-full py-4 px-8 bg-white rounded-md shadow space-y-2'>
          <h4 className='text-sm text-text-secondary'>Total Products</h4>
          <h2 className='text-2xl font-bold text-text-primary'>$282,590</h2>
          <p className='flex items-center text-sm gap-1 text-text-secondary'>
            <span className='flex items-end text-sm text-green-400'>
              <TiArrowSortedUp className='text-xl' />
              12.5%
            </span>
            vs last month
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard