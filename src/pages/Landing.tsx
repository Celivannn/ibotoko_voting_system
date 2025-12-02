import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { 
  Vote, Shield, Flag, Users, CheckCircle2, Lock, Award, Star, Calendar, 
  BarChart3, Clock, MapPin, FileText, Bell, Search, Filter,
  TrendingUp, Eye, Download, Upload, Settings, HelpCircle,
  UserCheck, CalendarDays, ShieldCheck, Globe,
  Smartphone, Zap, BarChart, Users2, Fingerprint, QrCode,
  Monitor, Database, Cpu, Wifi, Server, Key, Scan
} from 'lucide-react';
import SplashScreen from '@/components/SplashScreen';

const Landing = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('voter');
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    console.log('✅ Landing: Splash completed, transitioning to landing page');
    setShowSplash(false);
  }, []);

  useEffect(() => {
    console.log('🏠 Landing: Component mounted, showSplash:', showSplash);
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      console.log('🧹 Landing: Cleanup');
      clearInterval(timer);
    };
  }, []);

  const electionStats = {
    totalVoters: 1507,
    voted: 7560000,
    liveVotes: 1242,
    activeElections: 3
  };

  const recentActivities = [
    { time: '2 min ago', activity: 'New voter registration in Cagayan de Oro City', type: 'registration' },
    { time: '5 min ago', activity: 'Vote cast in Barangay Cugman', type: 'vote' },
    { time: '10 min ago', activity: 'Election official logged in', type: 'admin' }
  ];

  if (showSplash) {
    console.log('🔄 Landing: Rendering SplashScreen');
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  console.log('🎉 Landing: Rendering main landing content');
  
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/api/placeholder/1920/1080')] bg-cover bg-center opacity-10"></div>
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header Bar */}
        <div className="border-b border-cyan-500/10">
          <div className="container mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-6 text-cyan-100 text-sm">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4" />
                  <span>{currentTime.toLocaleDateString('en-PH', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{currentTime.toLocaleTimeString('en-PH')}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-cyan-100 hover:text-cyan-50">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Help Center
                </Button>
                <Button variant="ghost" size="sm" className="text-cyan-100 hover:text-cyan-50">
                  <Globe className="w-4 h-4 mr-2" />
                  EN
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Main Header */}
          <div className="text-center mb-12">
            {/* Logo and Badge */}
            <div className="flex justify-center items-center gap-4 mb-8">
              <div className="bg-cyan-500/10 backdrop-blur-md rounded-2xl p-4 border border-cyan-500/20 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-10 bg-red-500 rounded-full shadow-lg animate-bounce"></div>
                  <div className="w-4 h-10 bg-blue-500 rounded-full shadow-lg animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-4 h-10 bg-cyan-100 rounded-full shadow-lg animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-4 h-10 bg-yellow-400 rounded-full shadow-lg animate-bounce" style={{animationDelay: '0.3s'}}></div>
                </div>
              </div>
              <Badge className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-900 border-0 text-sm py-2 px-4 shadow-2xl font-bold">
                <Award className="w-4 h-4 mr-2" />
                Official COMELEC System
              </Badge>
            </div>

            {/* Main Title */}
            <h1 className="text-6xl md:text-8xl font-black text-cyan-50 mb-6 leading-tight drop-shadow-2xl">
              <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-300 bg-clip-text text-transparent animate-gradient">
                IBotoKo
              </span>
              <br />
              <span className="text-3xl md:text-5xl font-semibold text-cyan-100 mt-4 block bg-cyan-500/5 backdrop-blur-md py-3 px-6 rounded-2xl border border-cyan-500/10 shadow-2xl">
                Digital Election Platform
              </span>
            </h1>
            
            <p className="text-2xl text-cyan-100 max-w-3xl mx-auto leading-relaxed mb-4 font-bold drop-shadow-lg">
              Republic of the Philippines • Commission on Elections
            </p>
            <p className="text-xl text-cyan-200 max-w-2xl mx-auto font-semibold">
              Empowering Filipino voters with secure, accessible, and transparent digital elections
            </p>

            {/* Live Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12">
              <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-cyan-500/20 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
                <Users className="w-8 h-8 text-cyan-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-2xl font-bold text-cyan-50">1,507</div>
                <div className="text-cyan-300 text-sm">Registered Voters</div>
              </div>
              
              <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-emerald-500/20 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
                <Vote className="w-8 h-8 text-emerald-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-2xl font-bold text-emerald-50">{Math.floor(electionStats.voted / 1000000)}M+</div>
                <div className="text-emerald-300 text-sm">Votes Cast</div>
              </div>
              
              <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-blue-500/20 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
                <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-2xl font-bold text-blue-50">{electionStats.liveVotes}+</div>
                <div className="text-blue-300 text-sm">Live Votes/Min</div>
              </div>
              
              <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 shadow-2xl text-center group hover:scale-105 transition-transform duration-300">
                <Calendar className="w-8 h-8 text-purple-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-2xl font-bold text-purple-50">{electionStats.activeElections}</div>
                <div className="text-purple-300 text-sm">Active Elections</div>
              </div>
            </div>
          </div>

          {/* Portal Selection Tabs */}
          <div className="max-w-6xl mx-auto mb-12">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-slate-800/80 backdrop-blur-md border border-cyan-500/20 p-2 rounded-2xl mb-8">
                <TabsTrigger 
                  value="voter" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-cyan-600 text-cyan-100 data-[state=active]:text-slate-900 rounded-xl transition-all duration-300 font-semibold group"
                >
                  <Vote className="w-5 h-5 mr-2 group-data-[state=active]:scale-110 transition-transform" />
                  Voter Portal
                </TabsTrigger>
                <TabsTrigger 
                  value="admin" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 text-cyan-100 data-[state=active]:text-slate-900 rounded-xl transition-all duration-300 font-semibold group"
                >
                  <Shield className="w-5 h-5 mr-2 group-data-[state=active]:scale-110 transition-transform" />
                  Election Official
                </TabsTrigger>
              </TabsList>

              {/* Enhanced Voter Portal Content */}
              <TabsContent value="voter" className="space-y-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Main Voter Card */}
                  <Card className="lg:col-span-2 border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl group hover:shadow-3xl transition-all duration-500 border border-cyan-500/20">
                    <CardHeader className="text-center pb-6">
                      <div className="mx-auto w-28 h-28 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full flex items-center justify-center mb-6 shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative">
                        <div className="relative">
                          <Vote className="w-14 h-14 text-cyan-50" />
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-cyan-50 rounded-full border-4 border-emerald-500 flex items-center justify-center shadow-lg">
                            <Star className="w-4 h-4 text-emerald-600 fill-current" />
                          </div>
                        </div>
                      </div>
                      <CardTitle className="text-4xl text-cyan-50 mb-4 font-bold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                        Voter Portal
                      </CardTitle>
                      <CardDescription className="text-cyan-200 text-xl font-semibold">
                        Your Voice, Your Vote, Your Future
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Feature Grid */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-cyan-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Smartphone className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-cyan-100">Mobile-First Design</div>
                              <div className="text-cyan-300 text-sm">Vote from any device</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-cyan-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Fingerprint className="w-5 h-5 text-blue-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-cyan-100">Biometric Security</div>
                              <div className="text-cyan-300 text-sm">Advanced identity verification</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-cyan-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Zap className="w-5 h-5 text-purple-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-cyan-100">Instant Confirmation</div>
                              <div className="text-cyan-300 text-sm">Real-time vote receipt</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-cyan-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <BarChart className="w-5 h-5 text-orange-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-cyan-100">Live Tracking</div>
                              <div className="text-cyan-300 text-sm">Monitor election progress</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-cyan-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <QrCode className="w-5 h-5 text-red-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-cyan-100">QR Code Access</div>
                              <div className="text-cyan-300 text-sm">Quick ballot access</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-cyan-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Users2 className="w-5 h-5 text-yellow-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-cyan-100">Multi-language</div>
                              <div className="text-cyan-300 text-sm">Filipino & English support</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4 pt-6">
                        <Button 
                          onClick={() => navigate('/resident/login')} 
                          className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-slate-900 font-bold py-6 text-lg transition-all duration-300 hover:shadow-2xl border-0 shadow-lg group"
                          size="lg"
                        >
                          <Vote className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
                          Enter Voter Portal
                          <Zap className="w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                        </Button>
                        
                        <div className="grid grid-cols-2 gap-3">
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Voter Sidebar */}
                  <div className="space-y-6">
                    {/* Quick Access */}
                    <Card className="border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl border border-cyan-500/20">
                      <CardHeader>
                        <CardTitle className="text-cyan-50 flex items-center gap-2">
                          <Zap className="w-5 h-5 text-cyan-400" />
                          Quick Access
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="space-y-3">
                        {[
                          { icon: FileText, label: 'Ballot Preview', color: 'emerald' },
                          { icon: MapPin, label: 'Polling Stations', color: 'blue' },
                          { icon: Calendar, label: 'Election Calendar', color: 'purple' },
                          { icon: Users, label: 'Candidate Profiles', color: 'orange' },
                          { icon: Shield, label: 'Security Features', color: 'red' },
                          { icon: Download, label: 'Voter Guide PDF', color: 'cyan' }
                        ].map((item, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className="
                              w-full justify-start
                              text-cyan-100
                              border-cyan-400/10
                              bg-slate-700/20
                              hover:bg-slate-700/40
                              hover:text-cyan-50
                              hover:border-cyan-400/20
                              transition-all duration-300
                              group
                            "
                          >
                            <item.icon
                              className={`w-4 h-4 mr-3 text-${item.color}-400 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all`}
                            />
                            {item.label}
                          </Button>
                        ))}
                      </CardContent>
                    </Card>
                    {/* Voting Progress */}
                    <Card className="border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl border border-emerald-500/20">
                      <CardHeader>
                        <CardTitle className="text-cyan-50 flex items-center gap-2">
                          <TrendingUp className="w-5 h-5" />
                          Live Voting Progress
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between text-cyan-100 text-sm">
                            <span>National Votes</span>
                            <span>68%</span>
                          </div>
                          <Progress value={68} className="h-2 bg-slate-700/50 [&>div]:bg-gradient-to-r from-emerald-400 to-cyan-400" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-cyan-100 text-sm">
                            <span>Local Votes</span>
                            <span>42%</span>
                          </div>
                          <Progress value={42} className="h-2 bg-slate-700/50 [&>div]:bg-gradient-to-r from-blue-400 to-cyan-400" />
                        </div>
                        <div className="text-center">
                          <Badge className="bg-emerald-500/20 text-emerald-100 border-emerald-500/30">
                            <Eye className="w-3 h-3 mr-1" />
                            Live Updates
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Enhanced Admin Portal Content */}
              <TabsContent value="admin" className="space-y-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Main Admin Card */}
                  <Card className="lg:col-span-2 border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl group hover:shadow-3xl transition-all duration-500 border border-blue-500/20">
                    <CardHeader className="text-center pb-6">
                      <div className="mx-auto w-28 h-28 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mb-6 shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 relative">
                        <div className="relative">
                          <Shield className="w-14 h-14 text-blue-50" />
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-50 rounded-full border-4 border-blue-500 flex items-center justify-center shadow-lg">
                            <Lock className="w-4 h-4 text-blue-600" />
                          </div>
                        </div>
                      </div>
                      <CardTitle className="text-4xl text-blue-50 mb-4 font-bold bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
                        Election Command Center
                      </CardTitle>
                      <CardDescription className="text-blue-200 text-xl font-semibold">
                        Real-time Election Management & Monitoring
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Admin Feature Grid */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-blue-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Monitor className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-blue-100">Live Dashboard</div>
                              <div className="text-blue-300 text-sm">Real-time analytics</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-blue-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Database className="w-5 h-5 text-red-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-blue-100">Data Integrity</div>
                              <div className="text-blue-300 text-sm">Blockchain verification</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-blue-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Cpu className="w-5 h-5 text-purple-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-blue-100">AI Monitoring</div>
                              <div className="text-blue-300 text-sm">Anomaly detection</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-blue-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Wifi className="w-5 h-5 text-orange-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-blue-100">Network Status</div>
                              <div className="text-blue-300 text-sm">System health monitor</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-blue-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Server className="w-5 h-5 text-cyan-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-blue-100">Server Cluster</div>
                              <div className="text-blue-300 text-sm">Multi-region deployment</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-xl border border-blue-500/10 hover:bg-slate-700/80 transition-all duration-300 group">
                            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <Key className="w-5 h-5 text-yellow-400" />
                            </div>
                            <div>
                              <div className="font-semibold text-blue-100">Multi-factor Auth</div>
                              <div className="text-blue-300 text-sm">Enhanced security</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4 pt-6">
                        <Button 
                          onClick={() => navigate('/admin/login')} 
                          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-slate-900 font-bold py-6 text-lg transition-all duration-300 hover:shadow-2xl border-0 shadow-lg group"
                          size="lg"
                        >
                          <Shield className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
                          Access Command Center
                          <Scan className="w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                        </Button>
                        
                        <div className="grid grid-cols-2 gap-3">
                        </div>
                        
                        <div className="text-center">
                          <Badge variant="outline" className="bg-red-500/20 text-red-100 border-red-400/30 text-sm py-2 px-4 font-semibold">
                            <Lock className="w-3 h-3 mr-1" />
                            Authorized COMELEC Personnel Only
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Admin Sidebar */}
                  <div className="space-y-6">
                    {/* System Health */}
                    <Card className="border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl border border-blue-500/20">
                      <CardHeader>
                        <CardTitle className="text-blue-50 flex items-center gap-2">
                          <Server className="w-5 h-5" />
                          System Health
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { label: 'API Gateway', status: 'Operational', value: 100, color: 'emerald' },
                          { label: 'Database Cluster', status: 'Optimal', value: 95, color: 'emerald' },
                          { label: 'Cache Layer', status: 'Stable', value: 88, color: 'blue' },
                          { label: 'Security Layer', status: 'Active', value: 100, color: 'emerald' },
                          { label: 'Load Balancer', status: 'Balanced', value: 76, color: 'blue' }
                        ].map((system, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between text-blue-100 text-sm">
                              <span>{system.label}</span>
                              <span className={`text-${system.color}-400`}>{system.status}</span>
                            </div>
                            <Progress value={system.value} className={`h-1.5 bg-slate-700/50 [&>div]:bg-gradient-to-r from-${system.color}-400 to-${system.color}-500`} />
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl border border-cyan-500/20">
                      <CardHeader>
                        <CardTitle className="text-cyan-50 flex items-center gap-2">
                          <Zap className="w-5 h-5 text-cyan-400" />
                          Quick Access
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="space-y-3">
                        {[
                          { icon: FileText, label: 'Ballot Preview', color: 'emerald' },
                          { icon: MapPin, label: 'Polling Stations', color: 'blue' },
                          { icon: Calendar, label: 'Election Calendar', color: 'purple' },
                          { icon: Users, label: 'Candidate Profiles', color: 'orange' },
                          { icon: Shield, label: 'Security Features', color: 'red' },
                          { icon: Download, label: 'Voter Guide PDF', color: 'cyan' }
                        ].map((item, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className="
                              w-full justify-start
                              text-cyan-100
                              border-cyan-400/10
                              bg-slate-700/20
                              hover:bg-slate-700/40
                              hover:text-cyan-50
                              hover:border-cyan-400/20
                              transition-all duration-300
                              group
                            "
                          >
                            <item.icon
                              className={`w-4 h-4 mr-3 text-${item.color}-400 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all`}
                            />
                            {item.label}
                          </Button>
                        ))}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;