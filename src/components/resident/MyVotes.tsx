import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import axios from '@/lib/axios';
import { toast } from 'sonner';
import { 
  History, 
  Download, 
  FileText, 
  Calendar, 
  Award,
  Shield,
  CheckCircle2,
  Clock,
  User,
  MapPin,
  Building,
  Flag,
  BarChart3,
  Eye,
  ShieldCheck,
  TrendingUp,
  Users,
  Vote,
  Crown,
  Filter
} from 'lucide-react';

interface VoteRecord {
  id: number;
  candidate: {
    id: string;
    name: string;
    position: { 
      name: string;
      level: 'national' | 'city' | 'barangay';
    } | null;
    party?: string;
    city?: { name: string };
    barangay?: { name: string };
    resident?: {
      name?: string;
    };
  };
  election?: {
    id: number;
    name: string;
    date: string;
  };
  created_at: string;
  is_counted?: boolean;
}

interface ElectionSummary {
  election_id: number | string;
  election_name: string;
  total_votes: number;
  date: string;
}

const MyVotes = () => {
  const [votes, setVotes] = useState<VoteRecord[]>([]);
  const [electionSummaries, setElectionSummaries] = useState<ElectionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedElection, setSelectedElection] = useState<number | string | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'national' | 'city' | 'barangay'>('all');

  useEffect(() => {
    fetchVotes();
  }, []);

  const fetchVotes = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get('/resident/votes');
      console.log('Votes API Response:', response.data);
      
      const votesData = response.data.data || response.data;
      setVotes(votesData);

      const summaries: { [key: string]: ElectionSummary } = {};
      votesData.forEach((vote: VoteRecord) => {
        const electionId = vote.election?.id?.toString() || 'unknown';
        const electionName = vote.election?.name || 'Unknown Election';
        const electionDate = vote.election?.date || vote.created_at;
        
        if (!summaries[electionId]) {
          summaries[electionId] = {
            election_id: electionId,
            election_name: electionName,
            total_votes: 0,
            date: electionDate
          };
        }
        summaries[electionId].total_votes++;
      });
      setElectionSummaries(Object.values(summaries));
    } catch (error) {
      console.error('Error fetching votes:', error);
      toast.error('Failed to load vote history');
    } finally {
      setIsLoading(false);
    }
  };

  const getCandidateName = (vote: VoteRecord): string => {
    if (vote.candidate?.name) {
      return vote.candidate.name;
    }
    if (vote.candidate?.resident?.name) {
      return vote.candidate.resident.name;
    }
    return 'Unknown Candidate';
  };

  const getCandidateParty = (vote: VoteRecord): string => {
    return vote.candidate?.party || 'Independent';
  };

  const getCandidateLocation = (vote: VoteRecord): string => {
    return vote.candidate?.barangay?.name || vote.candidate?.city?.name || 'National';
  };

  const getPositionIcon = (positionName: string | null) => {
    if (!positionName) return <User className="w-4 h-4 text-cyan-300" />;
    
    const icons: Record<string, JSX.Element> = {
      "President": <Flag className="w-4 h-4 text-red-300" />,
      "Vice President": <Shield className="w-4 h-4 text-orange-300" />,
      "Senator": <Award className="w-4 h-4 text-purple-300" />,
      "Mayor": <Building className="w-4 h-4 text-emerald-300" />,
      "Governor": <Building className="w-4 h-4 text-blue-300" />,
      "Barangay Captain": <MapPin className="w-4 h-4 text-yellow-300" />,
      "Barangay Kagawad": <Users className="w-4 h-4 text-green-300" />,
      "City Councilor": <Users className="w-4 h-4 text-cyan-300" />,
    };
    return icons[positionName] || <User className="w-4 h-4 text-cyan-300" />;
  };

  const getLevelBadge = (level: string | null) => {
    const styles: Record<string, string> = {
      'national': 'bg-red-500/30 text-red-100 border-red-400/50',
      'city': 'bg-emerald-500/30 text-emerald-100 border-emerald-400/50',
      'barangay': 'bg-yellow-500/30 text-yellow-100 border-yellow-400/50',
    };
    return styles[level || ''] || 'bg-slate-500/30 text-slate-200 border-slate-400/50';
  };

  const getPartyColor = (party: string = 'Independent') => {
    const colors: Record<string, string> = {
      "Nacionalista": "bg-blue-500/30 text-blue-100 border-blue-400/50",
      "Liberal": "bg-yellow-500/30 text-yellow-100 border-yellow-400/50",
      "PDP-Laban": "bg-red-500/30 text-red-100 border-red-400/50",
      "NPC": "bg-emerald-500/30 text-emerald-100 border-emerald-400/50",
      "Independent": "bg-slate-500/30 text-slate-200 border-slate-400/50",
    };
    return colors[party] || "bg-slate-500/30 text-slate-200 border-slate-400/50";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-PH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const exportVoteHistory = () => {
    toast.success('Downloading your vote history...');
  };

  // Filter votes by election and level
  const filteredVotes = votes.filter(vote => {
    const electionMatch = selectedElection === 'all' || vote.election?.id?.toString() === selectedElection.toString();
    const levelMatch = selectedLevel === 'all' || vote.candidate.position?.level === selectedLevel;
    return electionMatch && levelMatch;
  });

  // Group votes by level for the summary
  const votesByLevel = {
    national: votes.filter(vote => vote.candidate.position?.level === 'national').length,
    city: votes.filter(vote => vote.candidate.position?.level === 'city').length,
    barangay: votes.filter(vote => vote.candidate.position?.level === 'barangay').length,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center py-12 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-cyan-500/20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
            <p className="text-lg font-medium text-cyan-100">Loading your voting history...</p>
            <p className="text-cyan-200 text-sm mt-2">Retrieving your election participation records</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-cyan-500/20 shadow-2xl">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full shadow-lg">
                <History className="w-6 h-6 text-white" />
              </div>
              My Voting History
            </h1>
            <p className="text-cyan-100 mt-2 font-medium">
              Review your past votes and election participation records
            </p>
          </div>

        </div>

        {/* Election Summary Cards */}
        {electionSummaries.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 bg-cyan-500/20 backdrop-blur-md shadow-2xl border border-cyan-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-cyan-200 text-sm font-semibold">Total Elections</p>
                    <p className="text-3xl font-bold text-white">{electionSummaries.length}</p>
                    <p className="text-cyan-300 text-xs mt-1 font-medium">Participated</p>
                  </div>
                  <div className="p-3 bg-cyan-500/30 rounded-full border border-cyan-400/30">
                    <Calendar className="w-6 h-6 text-cyan-300" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-emerald-500/20 backdrop-blur-md shadow-2xl border border-emerald-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-200 text-sm font-semibold">Total Votes Cast</p>
                    <p className="text-3xl font-bold text-white">{votes.length}</p>
                    <p className="text-emerald-300 text-xs mt-1 font-medium">All positions</p>
                  </div>
                  <div className="p-3 bg-emerald-500/30 rounded-full border border-emerald-400/30">
                    <CheckCircle2 className="w-6 h-6 text-emerald-300" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-red-500/20 backdrop-blur-md shadow-2xl border border-red-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-red-200 text-sm font-semibold">National Votes</p>
                    <p className="text-3xl font-bold text-white">{votesByLevel.national}</p>
                    <p className="text-red-300 text-xs mt-1 font-medium">President, Senators</p>
                  </div>
                  <div className="p-3 bg-red-500/30 rounded-full border border-red-400/30">
                    <Flag className="w-6 h-6 text-red-300" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-yellow-500/20 backdrop-blur-md shadow-2xl border border-yellow-500/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-200 text-sm font-semibold">Local Votes</p>
                    <p className="text-3xl font-bold text-white">{votesByLevel.city + votesByLevel.barangay}</p>
                    <p className="text-yellow-300 text-xs mt-1 font-medium">City & Barangay</p>
                  </div>
                  <div className="p-3 bg-yellow-500/30 rounded-full border border-yellow-400/30">
                    <MapPin className="w-6 h-6 text-yellow-300" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filters */}
        <Card className="border-0 bg-slate-800/60 backdrop-blur-md shadow-2xl border border-slate-600/50">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              {/* Election Filter */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-cyan-400" />
                  <span className="font-semibold text-white">Filter by Election:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge 
                    variant={selectedElection === 'all' ? 'default' : 'outline'}
                    className={`cursor-pointer transition-all duration-300 font-medium ${
                      selectedElection === 'all' 
                        ? 'bg-cyan-600 text-white border-cyan-500 shadow-lg' 
                        : 'bg-cyan-500/20 text-cyan-100 border-cyan-500/40 hover:bg-cyan-500/30 hover:text-white'
                    }`}
                    onClick={() => setSelectedElection('all')}
                  >
                    All Elections
                  </Badge>
                  {electionSummaries.map(summary => (
                    <Badge 
                      key={summary.election_id}
                      variant={selectedElection === summary.election_id ? 'default' : 'outline'}
                      className={`cursor-pointer transition-all duration-300 font-medium ${
                        selectedElection === summary.election_id 
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg' 
                          : 'bg-emerald-500/20 text-emerald-100 border-emerald-500/40 hover:bg-emerald-500/30 hover:text-white'
                      }`}
                      onClick={() => setSelectedElection(summary.election_id)}
                    >
                      {summary.election_name}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <Filter className="w-5 h-5 text-purple-400" />
                  <span className="font-semibold text-white">Filter by Level:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge 
                    variant={selectedLevel === 'all' ? 'default' : 'outline'}
                    className={`cursor-pointer transition-all duration-300 font-medium ${
                      selectedLevel === 'all' 
                        ? 'bg-purple-600 text-white border-purple-500 shadow-lg' 
                        : 'bg-purple-500/20 text-purple-100 border-purple-500/40 hover:bg-purple-500/30 hover:text-white'
                    }`}
                    onClick={() => setSelectedLevel('all')}
                  >
                    All Levels
                  </Badge>
                  <Badge 
                    variant={selectedLevel === 'national' ? 'default' : 'outline'}
                    className={`cursor-pointer transition-all duration-300 font-medium ${
                      selectedLevel === 'national' 
                        ? 'bg-red-600 text-white border-red-500 shadow-lg' 
                        : 'bg-red-500/20 text-red-100 border-red-500/40 hover:bg-red-500/30 hover:text-white'
                    }`}
                    onClick={() => setSelectedLevel('national')}
                  >
                    National
                  </Badge>
                  <Badge 
                    variant={selectedLevel === 'city' ? 'default' : 'outline'}
                    className={`cursor-pointer transition-all duration-300 font-medium ${
                      selectedLevel === 'city' 
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg' 
                        : 'bg-emerald-500/20 text-emerald-100 border-emerald-500/40 hover:bg-emerald-500/30 hover:text-white'
                    }`}
                    onClick={() => setSelectedLevel('city')}
                  >
                    City
                  </Badge>
                  <Badge 
                    variant={selectedLevel === 'barangay' ? 'default' : 'outline'}
                    className={`cursor-pointer transition-all duration-300 font-medium ${
                      selectedLevel === 'barangay' 
                        ? 'bg-yellow-600 text-white border-yellow-500 shadow-lg' 
                        : 'bg-yellow-500/20 text-yellow-100 border-yellow-500/40 hover:bg-yellow-500/30 hover:text-white'
                    }`}
                    onClick={() => setSelectedLevel('barangay')}
                  >
                    Barangay
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-0 bg-red-500/20 backdrop-blur-md border border-red-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-200 text-sm font-semibold">National Candidates</p>
                  <p className="text-2xl font-bold text-white">
                    {filteredVotes.filter(v => v.candidate.position?.level === 'national').length}
                  </p>
                </div>
                <Flag className="w-8 h-8 text-red-300 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-200 text-sm font-semibold">City Candidates</p>
                  <p className="text-2xl font-bold text-white">
                    {filteredVotes.filter(v => v.candidate.position?.level === 'city').length}
                  </p>
                </div>
                <Building className="w-8 h-8 text-emerald-300 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-yellow-500/20 backdrop-blur-md border border-yellow-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-200 text-sm font-semibold">Barangay Candidates</p>
                  <p className="text-2xl font-bold text-white">
                    {filteredVotes.filter(v => v.candidate.position?.level === 'barangay').length}
                  </p>
                </div>
                <MapPin className="w-8 h-8 text-yellow-300 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Votes Table */}
        <Card className="border-0 bg-slate-800/60 backdrop-blur-md shadow-2xl border border-slate-600/50">
          <CardHeader className="bg-gradient-to-r from-slate-700/50 to-cyan-500/20 border-b border-slate-600/50 p-6">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-bold text-white">Vote Records</h2>
              <Badge className="bg-cyan-500/30 text-cyan-100 border-cyan-500/50 font-medium">
                {filteredVotes.length} votes
              </Badge>
              {selectedLevel !== 'all' && (
                <Badge className={`font-medium ${getLevelBadge(selectedLevel)}`}>
                  {selectedLevel.toUpperCase()} LEVEL
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {filteredVotes.length === 0 ? (
              <div className="text-center py-12">
                <div className="bg-slate-700/50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 border border-slate-600/50">
                  <History className="w-8 h-8 text-cyan-400/60" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No Votes Found</h3>
                <p className="text-cyan-200 mb-4 font-medium">
                  {selectedElection === 'all' && selectedLevel === 'all'
                    ? "You haven't cast any votes in any election yet."
                    : `No votes found for the selected ${selectedElection !== 'all' ? 'election' : ''}${selectedElection !== 'all' && selectedLevel !== 'all' ? ' and ' : ''}${selectedLevel !== 'all' ? 'level' : ''}.`
                  }
                </p>
                <Button className="flex items-center gap-2 mx-auto bg-cyan-600 hover:bg-cyan-700 text-white font-medium">
                  <Eye className="w-4 h-4" />
                  View Current Election
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-slate-700/50">
                    <TableRow>
                      <TableHead className="font-semibold text-white">Candidate & Position</TableHead>
                      <TableHead className="font-semibold text-white">Level</TableHead>
                      <TableHead className="font-semibold text-white">Election</TableHead>
                      <TableHead className="font-semibold text-white">Political Party</TableHead>
                      <TableHead className="font-semibold text-white">Date Cast</TableHead>
                      <TableHead className="font-semibold text-white">Vote Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredVotes.map((vote, index) => {
                      const candidateName = getCandidateName(vote);
                      const candidateParty = getCandidateParty(vote);
                      
                      return (
                        <TableRow key={`${vote.id}-${index}`} className="border-slate-600/50 hover:bg-slate-700/40 transition-all duration-300 group">
                          <TableCell>
                            <div className="flex items-start gap-3">
                              <div className="flex-shrink-0 mt-1">
                                {getPositionIcon(vote.candidate.position?.name || null)}
                              </div>
                              <div>
                                <div className="font-semibold text-white">
                                  {candidateName}
                                </div>
                                <div className="text-cyan-200 text-sm mt-1 font-medium">
                                  {vote.candidate.position?.name || 'No Position'}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          
                          <TableCell>
                            {vote.candidate.position?.level && (
                              <Badge 
                                className={`font-medium ${getLevelBadge(vote.candidate.position.level)}`}
                              >
                                {vote.candidate.position.level.toUpperCase()}
                              </Badge>
                            )}
                          </TableCell>

                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-semibold text-white">
                                {vote.election?.name || 'Unknown Election'}
                              </div>
                              <div className="text-cyan-300 text-sm flex items-center gap-1 font-medium">
                                <Calendar className="w-3 h-3" />
                                {vote.election?.date 
                                  ? new Date(vote.election.date).getFullYear()
                                  : new Date(vote.created_at).getFullYear()
                                }
                              </div>
                            </div>
                          </TableCell>

                          <TableCell>
                            <Badge className={`font-medium ${getPartyColor(candidateParty)}`}>
                              {candidateParty}
                            </Badge>
                          </TableCell>

                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm font-semibold text-white">
                                {formatDate(vote.created_at).split(',')[0]}
                              </div>
                              <div className="text-cyan-300 text-xs font-medium">
                                {formatDate(vote.created_at).split(',')[1]}
                              </div>
                            </div>
                          </TableCell>

                          <TableCell>
                            <Badge className="bg-emerald-500/30 text-emerald-100 border-emerald-400/50 flex items-center gap-1 font-medium">
                              <CheckCircle2 className="w-3 h-3" />
                              Counted
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer Information */}
        <Card className="border-0 bg-slate-800/50 backdrop-blur-md border border-slate-600/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 text-cyan-200 font-medium">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-sm">Your voting history is secure and confidential. Only you can view this information.</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MyVotes;