import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import axios from '@/lib/axios';
import { toast } from 'sonner';
import { 
  User, 
  Mail, 
  MapPin, 
  Building, 
  CheckCircle2,
  Calendar,
  Vote
} from 'lucide-react';

interface Profile {
  id: number;
  name: string;
  email: string;
  barangay: { id: number; name: string };
  city: { id: number; name: string };
  email_verified_at: string | null;
  created_at: string;
}

const ResidentProfile = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/resident/me');
      setProfile(response.data);
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-PH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <Skeleton className="h-8 w-48 mx-auto mb-2 bg-slate-700" />
          <Skeleton className="h-4 w-64 mx-auto bg-slate-700" />
        </div>
        <Card className="border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl border border-slate-700">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Skeleton className="w-12 h-12 rounded-full bg-slate-700" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-24 bg-slate-700" />
                    <Skeleton className="h-6 w-32 bg-slate-700" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-8">
        <div className="text-cyan-100 text-lg">Failed to load profile</div>
        <Button 
          onClick={fetchProfile}
          className="mt-4 bg-cyan-600 hover:bg-cyan-700 text-white"
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-2">Voter Profile</h1>
        <p className="text-cyan-100 text-lg">Your personal information and voting status</p>
      </div>

      {/* Main Profile Card */}
      <Card className="border-0 bg-slate-800/90 backdrop-blur-md shadow-2xl border border-slate-700">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <User className="w-10 h-10 text-white" />
          </div>
          {/* Replace CardTitle with custom h2 to avoid white text issue */}
          <h2 className="text-3xl text-white font-bold text-center">{profile.name}</h2>
          <div className="flex justify-center gap-2 mt-3">
            <Badge className="bg-emerald-600 text-white border-emerald-600">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Registered Voter
            </Badge>
            {profile.email_verified_at && (
              <Badge className="bg-blue-600 text-white border-blue-600">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Verified Email
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Profile Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 bg-slate-700 rounded-2xl border border-slate-600">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-cyan-200 mb-1">Full Name</p>
                <p className="text-lg font-semibold text-white">{profile.name}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-700 rounded-2xl border border-slate-600">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-cyan-200 mb-1">Email Address</p>
                <p className="text-lg font-semibold text-white">{profile.email}</p>
                {!profile.email_verified_at && (
                  <Badge className="bg-yellow-600 text-white border-yellow-600 text-xs mt-1">
                    Unverified
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-700 rounded-2xl border border-slate-600">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                <Building className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-cyan-200 mb-1">City/Municipality</p>
                <p className="text-lg font-semibold text-white">{profile.city.name}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-700 rounded-2xl border border-slate-600">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-cyan-200 mb-1">Barangay</p>
                <p className="text-lg font-semibold text-white">{profile.barangay.name}</p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="flex items-start gap-4 p-4 bg-slate-700 rounded-2xl border border-slate-600">
              <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-cyan-200 mb-1">Member Since</p>
                <p className="text-lg font-semibold text-white">{formatDate(profile.created_at)}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-700 rounded-2xl border border-slate-600">
              <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center">
                <Vote className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-cyan-200 mb-1">Voting District</p>
                <p className="text-lg font-semibold text-white">
                  {profile.barangay.name}, {profile.city.name}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Notice */}
      <div className="text-center">
        <div className="text-cyan-300 text-sm font-medium">
          <p>Your personal information is protected under the Data Privacy Act of 2012</p>
          <p className="mt-1">COMELEC SecureVote System • Voter Portal</p>
        </div>
      </div>
    </div>
  );
};

export default ResidentProfile;