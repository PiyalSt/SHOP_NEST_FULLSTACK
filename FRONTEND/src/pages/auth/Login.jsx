import { useState } from 'react';
import { Link } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import FormField from './FormField';
import PasswordInput from './PasswordInput';

const inputClass = (error) =>
  `w-full text-sm text-text-primary py-2.5 px-4 border-2 rounded-md outline-brand-secondary ${
    error ? 'border-red-600' : 'border-border'
  }`;

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // যেকোনো input বদলালে এই একটা ফাংশনই চলবে (name দেখে বোঝে কোনটা)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // লেখা শুরু করলে ওই error মুছে যাবে
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) newErrors.email = 'Enter your email address';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email address';
    if (!form.password) newErrors.password = 'Enter your password';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // পেজ রিলোড আটকায়
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      // TODO: এখানে ব্যাকএন্ডে লগইন রিকোয়েস্ট পাঠাবেন
      // await axios.post('/api/auth/login', form);
      console.log('login data:', form);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='space-y-6'>
      <div className='space-y-1'>
        <h1 className='text-3xl font-semibold text-text-primary'>Welcome back</h1>
        <p className='text-sm text-text-secondary'>Log in to see your orders and saved items.</p>
      </div>

      <form onSubmit={handleSubmit} className='space-y-4' noValidate>
        <FormField label='Email' htmlFor='email' error={errors.email}>
          <input
            id='email'
            name='email'
            type='email'
            autoComplete='email'
            value={form.email}
            onChange={handleChange}
            placeholder='you@example.com'
            className={inputClass(errors.email)}
          />
        </FormField>

        <FormField label='Password' htmlFor='password' error={errors.password}>
          <PasswordInput
            id='password'
            name='password'
            autoComplete='current-password'
            value={form.password}
            onChange={handleChange}
            placeholder='Enter your password'
            error={errors.password}
          />
        </FormField>

        <div className='flex items-center justify-between'>
          <label className='flex items-center gap-2 text-sm text-text-primary cursor-pointer'>
            <input type='checkbox' className='w-4 h-4 accent-brand-secondary' />
            Keep me logged in
          </label>
          <Link to='/forgot-password' className='text-sm font-medium text-brand-secondary hover:underline'>
            Forgot password?
          </Link>
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-full py-2.5 rounded-md bg-brand-secondary text-white text-sm font-medium cursor-pointer active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed'
        >
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <div className='flex items-center gap-3 text-xs text-text-secondary'>
        <span className='h-px flex-1 bg-border' />
        or
        <span className='h-px flex-1 bg-border' />
      </div>

      <button
        type='button'
        className='w-full flex items-center justify-center gap-2 py-2.5 rounded-md border-2 border-border text-sm font-medium text-text-primary cursor-pointer active:scale-95 transition-all'
      >
        <FcGoogle size={20} />
        Continue with Google
      </button>

      <p className='text-sm text-center text-text-secondary'>
        New to SHOP_NEST?{' '}
        <Link to='/auth/register' className='font-medium text-brand-secondary hover:underline'>
          Create an account
        </Link>
      </p>
    </div>
  );
};

export default Login;