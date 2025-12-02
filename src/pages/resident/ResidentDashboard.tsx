import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LogOut, 
  User, 
  Vote, 
  History, 
  Shield,
  Flag,
  Home,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Bell,
  FileText,
  Award,
  Users,
  BarChart3,
  Eye,
  ShieldCheck,
  Activity,
  TrendingUp
} from 'lucide-react';
import ResidentProfile from '@/components/resident/ResidentProfile';
import VotingPanel from '@/components/resident/VotingPanel';
import MyVotes from '@/components/resident/MyVotes';
import { useEffect, useState } from 'react';

const ResidentDashboard = () => {
  const { user, logout } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("profile");
  const [electionStatus, setElectionStatus] = useState("active"); // active, ended, upcoming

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
      minute: '2-digit'
    });
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Magandang Umaga';
    if (hour < 18) return 'Magandang Hapon';
    return 'Magandang Gabi';
  };

  const getElectionStatusBadge = () => {
    switch (electionStatus) {
      case "active":
        return <Badge className="bg-emerald-600 text-white border-emerald-600 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          Voting Active
        </Badge>;
      case "ended":
        return <Badge className="bg-slate-600 text-white border-slate-600 flex items-center gap-1">
          <History className="w-3 h-3" />
          Election Ended
        </Badge>;
      case "upcoming":
        return <Badge className="bg-cyan-600 text-white border-cyan-600 flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          Coming Soon
        </Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white">
      {/* Header */}
      <header className="bg-slate-800/90 backdrop-blur-md border-b border-cyan-500 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-cyan-600 p-3 rounded-xl border border-cyan-500">
                <div className="flex items-center gap-2">
                  <Flag className="w-5 h-5 text-white" />
                  <Shield className="w-5 h-5 text-white" />
                  <Vote className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-cyan-300" />
                  IBotoKo Voter Portal
                </h1>
                <p className="text-cyan-100 text-sm flex items-center gap-1">
                  <User className="w-3 h-3" />
                  Secure Online Voting System - Republic of the Philippines
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Time and Election Status */}
              <div className="text-white text-right">
                <div className="flex items-center gap-2 text-sm bg-cyan-700 px-3 py-2 rounded-lg border border-cyan-600">
                  <Calendar className="w-3 h-3" />
                  {formatDate(currentTime)}
                </div>
                <div className="flex items-center gap-2 text-sm font-medium mt-2 bg-slate-700 px-3 py-2 rounded-lg border border-slate-600">
                  <Clock className="w-3 h-3 text-cyan-300" />
                  {formatTime(currentTime)}
                  <span className="ml-2">{getElectionStatusBadge()}</span>
                </div>
              </div>

              {/* User Info and Logout */}
              <div className="flex items-center gap-3">
                <Badge className="bg-cyan-600 text-white border-cyan-600">
                  <User className="w-3 h-3 mr-1" />
                  Verified Voter
                </Badge>
                <div className="text-white text-sm text-right">
                  <div className="font-semibold">{user?.name}</div>
                  <div className="text-cyan-100 text-xs">{user?.email}</div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={logout} 
                  className="bg-red-600 hover:bg-red-700 border-red-600 text-white hover:text-white"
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
      <div className="bg-slate-800/80 backdrop-blur-md border-b border-slate-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="text-2xl">🗳️</span>
                {getGreeting()}, {user?.name?.split(' ')[0]}!
              </h2>
              <p className="text-cyan-100 mt-1 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-300" />
                Registered Voter • Precinct 0123A • Barangay Cugman, Cagayan de Oro City
              </p>
            </div>
            <div className="flex items-center gap-4 mt-2 lg:mt-0">
              <Badge className="bg-emerald-600 text-white border-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Verified Voter
              </Badge>
              <Badge className="bg-cyan-600 text-white border-cyan-600 flex items-center gap-1">
                <Bell className="w-3 h-3" />
                1 New Notification
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 bg-gradient-to-br from-cyan-700 to-blue-700 backdrop-blur-md shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-100 text-sm font-medium">Voting Status</p>
                  <p className="text-2xl font-bold text-white">Ready to Vote</p>
                  <p className="text-cyan-200 text-xs mt-1">Ballot Available</p>
                </div>
                <Vote className="w-10 h-10 text-cyan-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-emerald-700 to-green-700 backdrop-blur-md shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Time Remaining</p>
                  <p className="text-2xl font-bold text-white">4:32:15</p>
                  <p className="text-emerald-200 text-xs mt-1">Until polls close</p>
                </div>
                <Clock className="w-10 h-10 text-emerald-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-purple-700 to-pink-700 backdrop-blur-md shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Voter Turnout</p>
                  <p className="text-2xl font-bold text-white">68%</p>
                  <p className="text-purple-200 text-xs mt-1">In your barangay</p>
                </div>
                <Users className="w-10 h-10 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="bg-slate-800/90 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700 mb-6">
            <TabsList className="grid w-full grid-cols-3 p-2 bg-slate-700">
              <TabsTrigger 
                value="profile" 
                className="flex items-center gap-2 data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-slate-200 hover:text-white"
              >
                <User className="w-4 h-4" />
                <span>My Profile</span>
                <Badge className="ml-1 h-5 w-5 p-0 text-xs bg-cyan-600 text-white border-cyan-600">
                  ✓
                </Badge>
              </TabsTrigger>
              
              <TabsTrigger 
                value="vote" 
                className="flex items-center gap-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white text-slate-200 hover:text-white"
              >
                <Vote className="w-4 h-4" />
                <span>Cast Vote</span>
                <Badge className="ml-1 h-5 w-5 p-0 text-xs bg-emerald-600 text-white border-emerald-600">
                  !
                </Badge>
              </TabsTrigger>
              
              <TabsTrigger 
                value="my-votes" 
                className="flex items-center gap-2 data-[state=active]:bg-purple-600 data-[state=active]:text-white text-slate-200 hover:text-white"
              >
                <History className="w-4 h-4" />
                <span>Vote History</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="profile" className="mt-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <User className="w-6 h-6 text-cyan-300" />
                  Voter Profile
                </h2>
                <p className="text-cyan-100 mt-1">
                  Review your voter information, registration details, and voting eligibility
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-emerald-600 text-white border-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Active Voter
                </Badge>
                <Button variant="outline" className="border-cyan-600 text-cyan-100 hover:bg-cyan-600 hover:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Voter's ID
                </Button>
              </div>
            </div>
            <ResidentProfile />
          </TabsContent>

          <TabsContent value="vote" className="mt-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Vote className="w-6 h-6 text-emerald-300" />
                  Official Ballot
                </h2>
                <p className="text-cyan-100 mt-1">
                  Exercise your right to vote. Select your candidates carefully.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-red-600 text-white border-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  Vote Cannot Be Changed
                </Badge>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Submit Ballot
                </Button>
              </div>
            </div>
            <VotingPanel />
          </TabsContent>

          <TabsContent value="my-votes" className="mt-6 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <History className="w-6 h-6 text-purple-300" />
                  Voting History
                </h2>
                <p className="text-cyan-100 mt-1">
                  Review your past votes and election participation
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-purple-600 text-white border-purple-600 flex items-center gap-1">
                  <BarChart3 className="w-3 h-3" />
                  3 Elections Participated
                </Badge>
                <Button variant="outline" className="border-cyan-600 text-cyan-100 hover:bg-cyan-600 hover:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Download Receipt
                </Button>
              </div>
            </div>
            <MyVotes />
          </TabsContent>
        </Tabs>

        {/* Voting Information Card */}
        <Card className="mt-8 border-0 bg-yellow-600 backdrop-blur-md border-yellow-500 shadow-2xl">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-yellow-200 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white text-lg">Important Voting Information</h4>
                <div className="text-yellow-100 text-sm mt-2 space-y-1">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    Voting period: May 9, 2024, 6:00 AM to 6:00 PM
                  </p>
                  <p className="flex items-center gap-2">
                    <Shield className="w-3 h-3" />
                    Your vote is encrypted and anonymous
                  </p>
                  <p className="flex items-center gap-2">
                    <Eye className="w-3 h-3" />
                    Once submitted, your vote cannot be changed
                  </p>
                  <p className="flex items-center gap-2">
                    <TrendingUp className="w-3 h-3" />
                    Results will be available after polls close
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-cyan-200">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-300" />
                <span>IBotoKo Secure Voting System</span>
              </div>
              <div className="w-px h-4 bg-cyan-500"></div>
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4 text-emerald-300" />
                <span>Republic of the Philippines</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>Your Vote is Confidential & Anonymous</span>
              <div className="w-px h-4 bg-cyan-500"></div>
              <span>© 2025 Commission on Elections</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ResidentDashboard;