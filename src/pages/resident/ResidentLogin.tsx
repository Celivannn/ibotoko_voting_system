import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Eye, 
  EyeOff, 
  Lock, 
  Mail,
  Vote,
  AlertCircle,
  CheckCircle2,
  Shield,
  Fingerprint
} from 'lucide-react';

const ResidentLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);
    
    try {
      await login(email, password, 'resident');
      setSuccess('Login successful! Redirecting to your dashboard...');
      // Redirect after successful login
      setTimeout(() => {
        navigate('/resident/dashboard');
      }, 1000);
    } catch (error: any) {
      setError(error?.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-10 text-emerald-400/20 animate-float">
        <Vote className="w-8 h-8" />
      </div>
      <div className="absolute bottom-20 right-10 text-teal-400/20 animate-float-delayed">
        <Shield className="w-8 h-8" />
      </div>
      <div className="absolute top-1/2 left-20 text-cyan-400/20 animate-float-slow">
        <Fingerprint className="w-6 h-6" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-6 text-cyan-100 hover:text-cyan-50 hover:bg-cyan-500/20 border border-cyan-500/30"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        
        {/* Main Login Card */}
        <Card className="border-0 bg-slate-800/80 backdrop-blur-md shadow-2xl">
          <CardHeader className="text-center pb-6">
            {/* Security Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-100 border-emerald-500/30 text-xs">
                <Fingerprint className="w-3 h-3 mr-1" />
                Secure Login
              </Badge>
            </div>
            
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Vote className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl text-cyan-50 font-bold">Voter Login</CardTitle>
            <CardDescription className="text-cyan-200 text-lg font-medium">
              Access your secure voting portal
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Welcome Notice */}
            <Alert className="bg-emerald-500/20 border-emerald-500/30">
              <AlertCircle className="w-4 h-4 text-emerald-300" />
              <AlertDescription className="text-emerald-100 text-sm">
                Welcome to the COMELEC SecureVote platform
              </AlertDescription>
            </Alert>

            {/* Error/Success Messages */}
            {error && (
              <Alert variant="destructive" className="bg-red-500/20 border-red-500/30">
                <AlertCircle className="w-4 h-4 text-red-300" />
                <AlertDescription className="text-red-100">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="bg-emerald-500/20 border-emerald-500/30">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <AlertDescription className="text-emerald-100">
                  {success}
                </AlertDescription>
              </Alert>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-3">
                <Label htmlFor="email" className="text-cyan-100 font-semibold text-sm">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-slate-700/50 border-slate-600/50 text-cyan-50 placeholder-cyan-300/50 focus:border-emerald-500 pl-10"
                    disabled={isLoading}
                  />
                  <Mail className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-3">
                <Label htmlFor="password" className="text-cyan-100 font-semibold text-sm">
                  <Lock className="w-4 h-4 inline mr-2" />
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-slate-700/50 border-slate-600/50 text-cyan-50 placeholder-cyan-300/50 focus:border-emerald-500 pl-10 pr-10"
                    disabled={isLoading}
                  />
                  <Lock className="w-4 h-4 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 text-emerald-400 hover:text-emerald-300"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              {/* Security Features Indicator */}
              <div className="flex items-center justify-between text-xs text-cyan-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span>SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span>Privacy Protected</span>
                </div>
              </div>

              {/* Login Button */}
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3 text-lg transition-all duration-300 shadow-lg hover:shadow-xl" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-cyan-100 border-t-transparent rounded-full animate-spin mr-2" />
                    Signing In...
                  </>
                ) : (
                  <>
                    <Vote className="w-5 h-5 mr-2" />
                    Access My Account
                  </>
                )}
              </Button>
            </form>

            {/* Additional Security Info */}
            <div className="text-center pt-4">
              <div className="text-cyan-400 text-xs space-y-1">
                <div className="flex items-center justify-center gap-2">
                  <Shield className="w-3 h-3" />
                  <span>Your voting data is protected and anonymous</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Lock className="w-3 h-3" />
                  <span>All voting activities are securely logged</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer Notice */}
        <div className="mt-6 text-center">
          <div className="text-cyan-500/60 text-xs font-medium">
            <p>COMELEC SecureVote System • Voter Portal</p>
            <p className="mt-1">© 2024 Commission on Elections. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Badge component since it wasn't imported
const Badge = ({ variant = 'default', className, children }: any) => {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
  const variants = {
    default: "bg-gray-100 text-gray-800",
    secondary: "bg-gray-500 text-white",
    destructive: "bg-red-500 text-white"
  };
  
  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default ResidentLogin;