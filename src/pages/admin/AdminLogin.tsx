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
  Shield, 
  Eye, 
  EyeOff, 
  Lock, 
  User, 
  AlertCircle,
  CheckCircle2,
  Server,
  Key
} from 'lucide-react';

const AdminLogin = () => {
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
      await login(email, password, 'admin');
      setSuccess('Login successful! Redirecting...');
      // Redirect after successful login
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 1000);
    } catch (error: any) {
      setError(error?.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Floating Security Icons */}
      <div className="absolute top-20 left-10 text-blue-400/20 animate-float">
        <Shield className="w-8 h-8" />
      </div>
      <div className="absolute bottom-20 right-10 text-purple-400/20 animate-float-delayed">
        <Lock className="w-8 h-8" />
      </div>
      <div className="absolute top-1/2 left-20 text-cyan-400/20 animate-float-slow">
        <Key className="w-6 h-6" />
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
              <Badge variant="secondary" className="bg-red-500/20 text-red-100 border-red-500/30 text-xs">
                <Server className="w-3 h-3 mr-1" />
                Secure Server
              </Badge>
            </div>
            
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl text-cyan-50 font-bold">Admin Portal</CardTitle>
            <CardDescription className="text-cyan-200 text-lg font-medium">
              Secure access to election management system
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Security Notice */}
            <Alert className="bg-blue-500/20 border-blue-500/30">
              <AlertCircle className="w-4 h-4 text-blue-300" />
              <AlertDescription className="text-blue-100 text-sm">
                Access restricted to authorized COMELEC personnel only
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
                  <User className="w-4 h-4 inline mr-2" />
                  Admin Email
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@comelec.gov.ph"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-slate-700/50 border-slate-600/50 text-cyan-50 placeholder-cyan-300/50 focus:border-cyan-500 pl-10"
                    disabled={isLoading}
                  />
                  <User className="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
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
                    className="bg-slate-700/50 border-slate-600/50 text-cyan-50 placeholder-cyan-300/50 focus:border-cyan-500 pl-10 pr-10"
                    disabled={isLoading}
                  />
                  <Lock className="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 text-cyan-400 hover:text-cyan-300"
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
                  <span>2FA Ready</span>
                </div>
              </div>

              {/* Login Button */}
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 text-lg transition-all duration-300 shadow-lg hover:shadow-xl" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-cyan-100 border-t-transparent rounded-full animate-spin mr-2" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5 mr-2" />
                    Secure Login
                  </>
                )}
              </Button>
            </form>

            {/* Additional Security Info */}
            <div className="text-center">
              <div className="text-cyan-400 text-xs space-y-1">
                <div className="flex items-center justify-center gap-2">
                  <Lock className="w-3 h-3" />
                  <span>All activities are logged and monitored</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <AlertCircle className="w-3 h-3" />
                  <span>Multiple failed attempts will trigger security lock</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer Security Notice */}
        <div className="mt-6 text-center">
          <div className="text-cyan-500/60 text-xs font-medium">
            <p>COMELEC SecureVote System v2.4.1</p>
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

export default AdminLogin;