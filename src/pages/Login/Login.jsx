import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { AuthContext } from '../../context/AuthContext';
import { LogIn, Globe } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const [email, setEmail] = useState('admin@ragejextransit.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/otp', { state: { email } });
    }, 800);
  };

  return (
    <Card variant="elevated" className="bg-white !p-8">
      {/* Headings — Figma: "Welcome to Transit" */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-primary mb-1.5">Welcome to Transit</h2>
        <p className="text-sm text-neutral-500">
          Secure access for transit operations and commuters.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSignIn} className="flex flex-col gap-5">
        <Input
          label="Employee ID or Email"
          id="email"
          type="email"
          placeholder="Enter Employee ID or Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          required
        />

        {/* Password field with Forgot Password inline */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="password" className="text-sm font-semibold text-primary">Password</label>
            <button 
              type="button"
              onClick={() => alert('Forgot password helper is mock-only.')}
              className="text-xs text-neutral-500 hover:text-primary transition-colors cursor-pointer font-medium"
            >
              Forgot Password?
            </button>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            required
          />
        </div>

        {/* Remember Me */}
        <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-neutral-600 select-none">
          <input 
            type="checkbox" 
            className="h-4 w-4 rounded border-neutral-300 text-primary focus:ring-primary cursor-pointer"
          />
          <span>Remember Me</span>
        </label>

        {/* Sign In Button — Figma: "Sign In →" */}
        <Button type="submit" loading={loading} className="w-full !py-3 !text-base">
          <span className="flex items-center justify-center gap-2">
            Sign In
            <LogIn size={16} />
          </span>
        </Button>

        {/* OR Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-border-custom" />
          <span className="text-xs text-neutral-400 font-medium uppercase">or</span>
          <div className="flex-1 h-px bg-border-custom" />
        </div>

        {/* Continue as Passenger */}
        <Button 
          type="button" 
          variant="secondary"
          onClick={() => alert('Passenger portal is coming in next release.')}
          className="w-full"
        >
          <span className="flex items-center justify-center gap-2">
            <Globe size={16} />
            Continue as Passenger
          </span>
        </Button>

        {/* Help link */}
        <div className="text-center text-xs text-neutral-400 font-medium mt-1">
          Need Help?{' '}
          <button 
            type="button"
            onClick={() => alert('System support is offline.')}
            className="text-primary font-semibold hover:underline cursor-pointer"
          >
            Contact System Support
          </button>
        </div>
      </form>
    </Card>
  );
};

export default Login;
