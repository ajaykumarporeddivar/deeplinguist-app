import clsx from 'clsx';
import type { NextPage } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { AiOutlineLogin, AiOutlineMail, AiOutlinePassword } from 'lucide-react';

interface AuthState {
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
}

const initialAuthState: AuthState = {
  email: '',
  password: '',
  passwordConfirm: '',
  name: '',
};

const Auth = () => {
  const [authState, setAuthState] = useState(initialAuthState);
  const [errors, setErrors] = useState({});

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setAuthState({ ...authState, [name]: value });
  };

  const handleSubmit = () => {
    // TODO: Implement user registration logic here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50">
      <div className="text-center max-w-md p-8">
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-bold text-zinc-700 mb-2" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={authState.name}
              onChange={handleChange}
              className={clsx('text-sm w-full p-2 mb-4', errors.name && 'border-2 border-red-400')}
            />
            {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold text-zinc-700 mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={authState.email}
              onChange={handleChange}
              className={clsx('text-sm w-full p-2 mb-4', errors.email && 'border-2 border-red-400')}
            />
            {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold text-zinc-700 mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={authState.password}
              onChange={handleChange}
              className={clsx('text-sm w-full p-2 mb-4', errors.password && 'border-2 border-red-400')}
            />
            {errors.password && <p className="text-xs text-red-400">{errors.password}</p>}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-bold text-zinc-700 mb-2" htmlFor="passwordConfirm">
              Confirm Password
            </label>
            <input
              id="passwordConfirm"
              type="password"
              name="passwordConfirm"
              value={authState.passwordConfirm}
              onChange={handleChange}
              className={clsx('text-sm w-full p-2 mb-4', errors.passwordConfirm && 'border-2 border-red-400')}
            />
            {errors.passwordConfirm && <p className="text-xs text-red-400">{errors.passwordConfirm}</p>}
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl text-sm font-semibold hover:bg-zinc-700 transition-colors"
          >
            Register
          </button>
        </form>
        <p className="text-sm text-zinc-400 mb-8">Already have an account?{' '}
          <Link href="/login" className="text-blue-500 transition-colors duration-300">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Auth;