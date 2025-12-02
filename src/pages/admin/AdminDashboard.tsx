import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LogOut, 
  Users, 
  UserCheck, 
  BarChart3, 
  MapPin, 
  Building, 
  Shield,
  Vote,
  Flag,
  Crown,
  Award,
  Settings,
  Bell,
  Home,
  Calendar,
  Clock,
  TrendingUp,
  UserCog,
  Activity,
  Server,
  ShieldCheck,
  Eye
} from 'lucide-react';
import ResidentManagement from '@/components/admin/ResidentManagement';
import CandidateManagement from '@/components/admin/CandidateManagement';
import VoteTally from '@/components/admin/VoteTally';
import { useEffect, useState } from 'react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("residents");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-PH', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-PH', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Magandang Umaga';
    if (hour < 18) return 'Magandang Hapon';
    return 'Magandang Gabi';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="bg-slate-800/80 backdrop-blur-md border-b border-cyan-500/30 shadow-2xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-cyan-500/20 p-3 rounded-xl border border-cyan-500/30">
                <div className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-cyan-400" />
                  <Flag className="w-6 h-6 text-emerald-400" />
                  <Crown className="w-6 h-6 text-yellow-400" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-cyan-50 flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-cyan-400" />
                  IBotoKo Admin Portal
                </h1>
                <p className="text-cyan-200 text-sm flex items-center gap-1">
                  <Server className="w-3 h-3" />
                  Commission on Elections - Secure Administrative Dashboard
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Time and Date */}
              <div className="text-cyan-50 text-right">
                <div className="flex items-center gap-2 text-sm bg-cyan-500/20 px-3 py-2 rounded-lg border border-cyan-500/30">
                  <Calendar className="w-3 h-3" />
                  {formatDate(currentTime)}
                </div>
                <div className="flex items-center gap-2 text-lg font-mono font-bold mt-2 bg-slate-700/50 px-3 py-2 rounded-lg border border-slate-600/50">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  {formatTime(currentTime)}
                </div>
              </div>

              {/* User Info and Logout */}
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-100 border-cyan-500/30">
                  <Shield className="w-3 h-3 mr-1" />
                  System Admin
                </Badge>
                <div className="text-cyan-50 text-sm text-right">
                  <div className="font-semibold">{user?.name}</div>
                  <div className="text-cyan-200">{user?.email}</div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={logout} 
                  className="bg-red-500/20 hover:bg-red-500/30 border-red-500/30 text-red-100 hover:text-red-50"
                  size="sm"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Welcome Banner */}
      <div className="bg-slate-800/50 backdrop-blur-md border-b border-slate-700/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold text-cyan-50 flex items-center gap-2">
                <span className="text-2xl">👋</span>
                {getGreeting()}, {user?.name?.split(' ')[0]}!
              </h2>
              <p className="text-cyan-200 mt-1">
                Welcome to the IBotoKo Secure Election Management System
              </p>
            </div>
            <div className="flex items-center gap-4 mt-2 lg:mt-0">
              <Badge variant="outline" className="bg-emerald-500/20 text-emerald-100 border-emerald-500/30 flex items-center gap-1">
                <Activity className="w-3 h-3" />
                Live System
              </Badge>
              <Badge className="bg-green-500/20 text-green-100 border-green-500/30 flex items-center gap-1">
                <Bell className="w-3 h-3" />
                All Systems Operational
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {/* Quick Stats */}

        {/* Main Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="bg-slate-800/80 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50 mb-6">
            <TabsList className="grid w-full grid-cols-3 p-2 bg-slate-700/50">
              <TabsTrigger 
                value="residents" 
                className="flex items-center gap-2 data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-cyan-100"
              >
                <Users className="w-4 h-4" />
                <span>Voter Management</span>
                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs bg-cyan-500/20 text-cyan-100 border-cyan-500/30">
                  {12.4}
                </Badge>
              </TabsTrigger>
              
              <TabsTrigger 
                value="candidates" 
                className="flex items-center gap-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white text-emerald-100"
              >
                <UserCheck className="w-4 h-4" />
                <span>Candidate Registry</span>
                <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 text-xs bg-emerald-500/20 text-emerald-100 border-emerald-500/30">
                  {247}
                </Badge>
              </TabsTrigger>
              
              <TabsTrigger 
                value="tally" 
                className="flex items-center gap-2 data-[state=active]:bg-purple-600 data-[state=active]:text-white text-purple-100"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Live Tally</span>
                <Badge className="ml-1 h-5 w-5 p-0 text-xs bg-green-500/20 text-green-100 border-green-500/30">
                  Live
                </Badge>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="residents" className="mt-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-cyan-50 flex items-center gap-2">
                  <Users className="w-6 h-6 text-cyan-400" />
                  Voter Management System
                </h2>
                <p className="text-cyan-200 mt-1">
                  Manage registered voters, verify identities, and monitor voter registration status
                </p>
              </div>
              <Button className="bg-cyan-600 hover:bg-cyan-700 flex items-center gap-2">
                <UserCog className="w-4 h-4" />
                Voter Management Tools
              </Button>
            </div>
            <ResidentManagement />
          </TabsContent>

          <TabsContent value="candidates" className="mt-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-cyan-50 flex items-center gap-2">
                  <UserCheck className="w-6 h-6 text-emerald-400" />
                  Candidate Registry
                </h2>
                <p className="text-cyan-200 mt-1">
                  Manage political candidates, track nominations, and monitor certificate of candidacy
                </p>
              </div>
              <Button className="bg-emerald-600 hover:bg-emerald-700 flex items-center gap-2">
                <Award className="w-4 h-4" />
                Candidate Management Tools
              </Button>
            </div>
            <CandidateManagement />
          </TabsContent>

          <TabsContent value="tally" className="mt-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-cyan-50 flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                  Live Election Tally
                </h2>
                <p className="text-cyan-200 mt-1">
                  Real-time vote counting, results monitoring, and election progress tracking
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-500/20 text-red-100 border-red-500/30 flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  Live Monitoring
                </Badge>
                <Button className="bg-purple-600 hover:bg-purple-700 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Refresh Data
                </Button>
              </div>
            </div>
            <VoteTally />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-slate-700/50">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-cyan-300">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>IBotoKo Secure Admin System</span>
              </div>
              <div className="w-px h-4 bg-cyan-500/30"></div>
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-emerald-400" />
                <span>Republic of the Philippines</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>Secure Admin Portal v2.4.1</span>
              <div className="w-px h-4 bg-cyan-500/30"></div>
              <span>© 2025 Commission on Elections</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default AdminDashboard;