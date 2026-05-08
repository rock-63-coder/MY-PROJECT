import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, NavLink } from 'react-router'; 
import { loginUser } from "../authSlice";
import { useEffect, useState } from 'react';


const loginSchema = z.object({
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak") 
});

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) }); // Using renamed schema

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(loginUser(data));
  };

  return (
   <div className="min-h-screen flex items-center justify-center p-4
                bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200">

  <div className="card w-96
                  bg-white/80 backdrop-blur-xl
                  border border-white/40
                  shadow-xl shadow-black/20
                  transition-all duration-500 ease-out
                  hover:-translate-y-2 hover:scale-[1.04]
                  hover:shadow-[0_0_45px_rgba(99,102,241,0.6)]
                  hover:border-primary">

    <div className="card-body">

      {/* Title */}
      <h2 className="card-title justify-center text-3xl mb-6
                     font-extrabold tracking-wide
                     bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                     bg-clip-text text-transparent">
        Coding Platform
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* Email */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Email</span>
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            className={`input input-bordered w-full
                        transition-all duration-300
                        focus:ring-2 focus:ring-indigo-400/60
                        hover:border-indigo-400
                        hover:shadow-[0_0_12px_rgba(99,102,241,0.4)]
                        ${errors.emailId ? 'input-error' : ''}`}
            {...register('emailId')}
          />
          {errors.emailId && (
            <span className="text-error text-sm mt-1">{errors.emailId.message}</span>
          )}
        </div>

        {/* Password */}
        <div className="form-control mt-4">
          <label className="label">
            <span className="label-text font-medium">Password</span>
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className={`input input-bordered w-full pr-10
                          transition-all duration-300
                          focus:ring-2 focus:ring-purple-400/60
                          hover:border-purple-400
                          hover:shadow-[0_0_12px_rgba(168,85,247,0.4)]
                          ${errors.password ? 'input-error' : ''}`}
              {...register('password')}
            />

            <button
              type="button"
              className="absolute top-1/2 right-3 -translate-y-1/2
                         text-gray-500
                         transition-all duration-300
                         hover:text-purple-500 hover:scale-110"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                     fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19
                           c-4.478 0-8.268-2.943-9.543-7" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                     fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            </button>
          </div>

          {errors.password && (
            <span className="text-error text-sm mt-1">{errors.password.message}</span>
          )}
        </div>

        {/* Button */}
        <div className="form-control mt-8 flex justify-center">
          <button
            type="submit"
            className={`btn w-full
                        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                        border-0 text-white
                        transition-all duration-500
                        hover:scale-[1.05]
                        hover:shadow-[0_0_30px_rgba(236,72,153,0.8)]
                        ${loading ? 'loading btn-disabled' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="loading loading-spinner"></span>
                Logging in...
              </>
            ) : 'Login'}
          </button>
        </div>
      </form>

      {/* Signup */}
      <div className="text-center mt-6">
        <span className="text-sm">
          Don't have an account?{' '}
          <NavLink
            to="/signup"
            className="font-semibold
                       bg-gradient-to-r from-indigo-500 to-pink-500
                       bg-clip-text text-transparent
                       hover:tracking-wide transition-all duration-300">
            Sign Up
          </NavLink>
        </span>
      </div>

    </div>
  </div>
</div>
  );
}

export default Login;