import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const PasswordInput = ({ id, name, value, onChange, placeholder, error, autoComplete }) => {
  const [show, setShow] = useState(false); // পাসওয়ার্ড দেখা যাবে কিনা

  return (
    <div className='relative'>
      <input
        id={id}
        name={name}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full text-sm text-text-primary py-2.5 pl-4 pr-11 border-2 rounded-md outline-brand-secondary ${
          error ? 'border-red-600' : 'border-border'
        }`}
      />
      <button
        type='button'
        onClick={() => setShow((prev) => !prev)}
        aria-label={show ? 'Hide password' : 'Show password'}
        className='absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary cursor-pointer'
      >
        {show ? <FiEyeOff size={18} /> : <FiEye size={18} />}
      </button>
    </div>
  );
};

export default PasswordInput;