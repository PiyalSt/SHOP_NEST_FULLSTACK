import { useState } from 'react';
import { Link } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import FormField from './FormField';
import PasswordInput from './PasswordInput';

const inputClass = (error) =>
  `w-full text-sm text-text-primary py-2.5 px-4 border-2 rounded-md outline-brand-secondary ${
    error ? 'border-red-600' : 'border-border'
  }`;

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    // checkbox এর মান checked এ থাকে, বাকিগুলোর value তে
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Enter your full name';
    if (!form.email.trim()) newErrors.email = 'Enter your email address';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email address';
    if (form.password.length < 8) newErrors.password = 'Use at least 8 characters';
    if (form.confirmPassword !== form.password) newErrors.confirmPassword = 'Passwords do not match';
    if (!form.agree) newErrors.agree = 'Accept the terms to create an account';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      // TODO: ব্যাকএন্ডে রেজিস্টার রিকোয়েস্ট পাঠাবেন
      // confirmPassword আর agree পাঠানোর দরকার নেই
      const { name, email, password } = form;
      // await axios.post('/api/auth/register', { name, email, password });
      console.log('register data:', { name, email, password });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='space-y-6'>
      <div className='space-y-1'>
        <h1 className='text-3xl font-semibold text-text-primary'>Create your account</h1>
        <p className='text-sm text-text-secondary'>It takes less than a minute.</p>
      </div>

      <form onSubmit={handleSubmit} className='space-y-4' noValidate>
        <FormField label='Full name' htmlFor='name' error={errors.name}>
          <input
            id='name'
            name='name'
            type='text'
            autoComplete='name'
            value={form.name}
            onChange={handleChange}
            placeholder='e.g. Rahim Uddin'
            className={inputClass(errors.name)}
          />
        </FormField>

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
            autoComplete='new-password'
            value={form.password}
            onChange={handleChange}
            placeholder='At least 8 characters'
            error={errors.password}
          />
        </FormField>

        <FormField label='Confirm password' htmlFor='confirmPassword' error={errors.confirmPassword}>
          <PasswordInput
            id='confirmPassword'
            name='confirmPassword'
            autoComplete='new-password'
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder='Re-enter your password'
            error={errors.confirmPassword}
          />
        </FormField>

        <div className='space-y-1'>
          <label className='flex items-start gap-2 text-sm text-text-primary cursor-pointer'>
            <input
              type='checkbox'
              name='agree'
              checked={form.agree}
              onChange={handleChange}
              className='mt-0.5 w-4 h-4 accent-brand-secondary'
            />
            <span>
              I agree to the{' '}
              <Link to='/terms' className='font-medium text-brand-secondary hover:underline'>
                Terms
              </Link>{' '}
              and{' '}
              <Link to='/privacy' className='font-medium text-brand-secondary hover:underline'>
                Privacy Policy
              </Link>
            </span>
          </label>
          {errors.agree && <p className='text-xs text-red-600'>{errors.agree}</p>}
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-full py-2.5 rounded-md bg-brand-secondary text-white text-sm font-medium cursor-pointer active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed'
        >
          {loading ? 'Creating account...' : 'Create account'}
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
        Sign up with Google
      </button>

      <p className='text-sm text-center text-text-secondary'>
        Already have an account?{' '}
        <Link to='/auth/login' className='font-medium text-brand-secondary hover:underline'>
          Log in
        </Link>
      </p>
    </div>
  );
};

export default Register;