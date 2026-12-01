import { Link, Outlet } from 'react-router';
import { FiCheck } from 'react-icons/fi';

const perks = [
  'Track every order from checkout to your doorstep',
  'Save addresses for faster checkout',
  'Pay with Cash on Delivery, bKash, Nagad or card',
];

const AuthLayout = () => {
  return (
    <div className='min-h-screen grid lg:grid-cols-2'>
      {/* বামের নীল প্যানেল: শুধু বড় স্ক্রিনে দেখাবে */}
      <aside className='hidden lg:flex flex-col justify-between bg-brand-primary text-white p-12'>
        <Link to='/' className='text-2xl font-bold tracking-tight'>
          SHOP_NEST
        </Link>

        <div className='max-w-md space-y-6'>
          <h2 className='text-4xl font-semibold leading-tight'>
            Everything you order, in one place.
          </h2>
          <ul className='space-y-3'>
            {perks.map((perk) => (
              <li key={perk} className='flex items-start gap-3 text-white/80'>
                <FiCheck className='mt-1 shrink-0 text-orange-500' />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className='text-sm text-white/50'>© 2026 SHOP_NEST</p>
      </aside>

      {/* ডানের ফর্মের অংশ */}
      <main className='flex flex-col items-center justify-center gap-8 px-6 py-12 bg-white'>
        {/* ছোট স্ক্রিনে প্যানেল নেই, তাই লোগো এখানে */}
        <Link to='/' className='lg:hidden text-2xl font-bold text-brand-primary'>
          SHOP_NEST
        </Link>

        <div className='w-full max-w-md'>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;