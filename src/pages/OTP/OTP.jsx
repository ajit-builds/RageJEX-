import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { AuthContext } from '../../context/AuthContext';

const OTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useContext(AuthContext);
  const email = location.state?.email || 'admin@ragejextransit.com';
  
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = (e) => {
    e.preventDefault();
    if (!code) {
      setError('Verification code is required');
      return;
    }
    if (code.length !== 6 || isNaN(code)) {
      setError('Code must be a 6-digit number');
      return;
    }

    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      if (code === '123456') {
        // Successful login
        if (auth) {
          auth.login(email, 'mock-password');
        }
        navigate('/dashboard');
      } else {
        setError('Invalid code. Use mock code 123456 to log in.');
      }
    }, 800);
  };

  return (
    <Card variant="elevated" className="bg-white">
      {/* Headings */}
      <div className="mb-6 text-center">
        <h2 className="text-section font-bold text-primary mb-1.5">Verification Code</h2>
        <p className="text-caption text-neutral-500">
          Enter the 6-digit verification code sent to <br />
          <span className="font-semibold text-neutral-700">{email}</span>
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleVerify} className="flex flex-col gap-4">
        <Input
          label="Secure Verification Code"
          id="otp"
          type="text"
          maxLength={6}
          placeholder="123456"
          value={code}
          onChange={(e) => {
            setError('');
            setCode(e.target.value.replace(/\D/g, ''));
          }}
          error={error}
          className="text-center font-mono tracking-widest text-lg"
          required
        />

        <div className="text-caption text-neutral-500 select-none">
          <span>Didn't receive the code? </span>
          <button
            type="button"
            onClick={() => alert('Verification code resent. Enter code 123456.')}
            className="text-neutral-700 hover:text-primary transition-colors cursor-pointer font-semibold underline"
          >
            Resend Code
          </button>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 mt-4">
          <Button type="submit" loading={loading} className="w-full">
            Verify & Proceed
          </Button>

          <Button 
            type="button" 
            variant="ghost"
            onClick={() => navigate('/')}
            className="w-full"
          >
            Back to Login
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default OTP;
