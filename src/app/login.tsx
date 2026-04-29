import clsx from 'clsx';
import type { NextPage } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { AiOutlineLogin, AiOutlineMail, AiOutlinePassword } from 'lucide-react';

interface LoginState {
  email: string;
  password: string;
}

const initialLoginState: LoginState = {
  email: '',
  password: '',
};

const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const { value } = event.target;
  // Handle email input change
};

const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const { value } = event.target;
  // Handle password input change
};

const handleLogin = () => {
  // TODO: Implement login logic here
};

const Login = () => {
  const [loginState, setLoginState] = useState(initialLoginState);
  const [errors, setErrors] = useState({});

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setLoginState({ ...loginState, [name]: value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50">
      <div className="text-center max-w-md p-8">
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">Log In</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-sm font-bold text-zinc-700 mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={loginState.email}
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
              value={loginState.password}
              onChange={handleChange}
              className={clsx('text-sm w-full p-2 mb-4', errors.password && 'border-2 border-red-400')}
            />
            {errors.password && <p className="text-xs text-red-400">{errors.password}</p>}
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-zinc-900 text-white rounded-xl text-sm font-semibold hover:bg-zinc-700 transition-colors"
          >
            Log In
          </button>
        </form>
        <p className="text-sm text-zinc-400 mb-8">Don't have an account?{' '}
          <Link href="/register" className="text-blue-500 transition-colors duration-300">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;