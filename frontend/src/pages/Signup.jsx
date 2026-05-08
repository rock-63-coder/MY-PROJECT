import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, NavLink } from 'react-router';
import { registerUser } from '../authSlice';

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak")
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.auth); // Removed error as it wasn't used

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
   <div className="min-h-screen flex items-center justify-center p-4 
                bg-gradient-to-br from-base-200 via-base-300 to-base-200">
      
  <div className="card w-96 bg-base-100/80 backdrop-blur-xl
                  border border-base-300
                  shadow-xl shadow-black/20
                  transition-all duration-500 ease-out
                  hover:-translate-y-2 hover:scale-[1.03]
                  hover:shadow-[0_0_40px_rgba(0,0,0,0.6)]
                  hover:border-primary">
        
    <div className="card-body">
      <h2 className="card-title justify-center text-3xl mb-6
                     tracking-wide font-bold
                     bg-gradient-to-r from-primary to-secondary
                     bg-clip-text text-transparent">
    
        Coding Platform
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        
        {/* First Name */}
        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">First Name</span>
          </label>
          <input
            type="text"
            placeholder="John"
            className={`input input-bordered w-full
                        transition-all duration-300
                        focus:ring-2 focus:ring-primary/50
                        hover:border-primary
                        ${errors.firstName ? 'input-error' : ''}`}
            {...register('firstName')}
          />
          {errors.firstName && (
            <span className="text-error text-sm mt-1">{errors.firstName.message}</span>
          )}
        </div>

        {/* Email */}
        <div className="form-control mt-4">
          <label className="label">
            <span className="label-text font-medium">Email</span>
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            className={`input input-bordered w-full
                        transition-all duration-300
                        focus:ring-2 focus:ring-primary/50
                        hover:border-primary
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
                          focus:ring-2 focus:ring-primary/50
                          hover:border-primary
                          ${errors.password ? 'input-error' : ''}`}
              {...register('password')}
            />

            <button
              type="button"
              className="absolute top-1/2 right-3 -translate-y-1/2
                         text-gray-500
                         transition-all duration-300
                         hover:text-primary hover:scale-110"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19
                           c-4.478 0-8.268-2.943-9.543-7
                           a9.97 9.97 0 011.563-3.029m5.858.908
                           a3 3 0 114.243 4.243" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor">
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

        {/* Submit */}
        <div className="form-control mt-8 flex justify-center">
          <button
            type="submit"
            className={`btn btn-primary w-full
                        transition-all duration-500
                        hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]
                        hover:scale-[1.03]
                        ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? 'Signing Up...' : 'Sign Up'}
          </button>
        </div>
      </form>

      {/* Login */}
      <div className="text-center mt-6">
        <span className="text-sm">
          Already have an account?{' '}
          <NavLink
            to="/login"
            className="link link-primary font-medium
                       hover:underline hover:tracking-wide transition-all duration-300"
          >
            Login
          </NavLink>
        </span>
      </div>
    </div>
  </div>
</div>

  );
}

export default Signup;