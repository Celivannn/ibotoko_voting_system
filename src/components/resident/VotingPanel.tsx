import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import axios from '@/lib/axios';
import { 
  Vote, 
  User, 
  Shield,
  AlertCircle,
  CheckCircle2,
  Clock,
  Flag,
  Building,
  MapPin,
  Award,
  Users,
  FileText,
  Lock,
  Crown,
  Target,
  TrendingUp,
  ShieldCheck,
  XCircle
} from 'lucide-react';

interface Position {
  id: string;
  name: string;
  level: 'barangay' | 'city' | 'national';
}

interface SimplePlace {
  id: string;
  name: string;
}

interface Candidate {
  id: string;
  name: string | null;
  position: Position | null;
  barangay: SimplePlace | null;
  city: SimplePlace | null;
  party?: string;
  is_incumbent?: boolean;
}

interface Resident {
  id: string;
  barangay_id: string;
  city_id: string;
  name: string;
  barangay: { id: string; name: string };
  city: { id: string; name: string };
}

const VotingPanel: React.FC = () => {
  const [resident, setResident] = useState<Resident | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedVotes, setSelectedVotes] = useState<{ [positionId: string]: string[] }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isVoting, setIsVoting] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('6:00:00');

  const normalize = (str: string) => str.toLowerCase().trim();

  // ENFORCED VOTE LIMITS - Updated with your requirements
  const positionLimits: { [key: string]: number } = {
    'barangay captain': 1,
    'barangay kagawad': 5,
    'sk chairperson': 1,
    'sk kagawad': 5,
    'mayor': 1,
    'vice mayor': 1,
    'city councilor': 5,
    'congressman': 1,
    'governor': 1,
    'vice governor': 1,
    'provincial board member': 5,
    'president': 1,
    'vice president': 1,
    'senator': 5,
  };

  // Positions requiring exact number of votes
  const requiredCounts: { [key: string]: number } = {
    'barangay kagawad': 5,
    'city councilor': 5,
    'senator': 5,
  };

  const positionIcons: { [key: string]: JSX.Element } = {
    'president': <Crown className="w-4 h-4 text-yellow-400" />,
    'vice president': <Shield className="w-4 h-4 text-blue-400" />,
    'senator': <Award className="w-4 h-4 text-purple-400" />,
    'governor': <Building className="w-4 h-4 text-indigo-400" />,
    'mayor': <Building className="w-4 h-4 text-green-400" />,
    'barangay captain': <MapPin className="w-4 h-4 text-orange-400" />,
    'city councilor': <Users className="w-4 h-4 text-teal-400" />,
    'barangay kagawad': <Users className="w-4 h-4 text-pink-400" />,
  };

  const getPositionIcon = (positionName: string) => {
    const normalized = normalize(positionName);
    return positionIcons[normalized] || <User className="w-4 h-4 text-cyan-400" />;
  };

  const getPartyColor = (party: string = 'Independent') => {
    const colors: Record<string, string> = {
      "Nacionalista": "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-blue-400",
      "Liberal": "bg-gradient-to-r from-yellow-500 to-amber-500 text-white border-yellow-400",
      "PDP-Laban": "bg-gradient-to-r from-red-500 to-rose-500 text-white border-red-400",
      "NPC": "bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-400",
      "Lakas-CMD": "bg-gradient-to-r from-purple-500 to-violet-500 text-white border-purple-400",
      "Independent": "bg-gradient-to-r from-gray-500 to-slate-500 text-white border-gray-400",
    };
    return colors[party] || "bg-gradient-to-r from-gray-500 to-slate-500 text-white border-gray-400";
  };

  useEffect(() => {
    fetchResidentAndCandidates();
    // Simulate time countdown
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        const [hours, minutes, seconds] = prev.split(':').map(Number);
        if (seconds > 0) return `${hours}:${minutes}:${seconds - 1}`;
        if (minutes > 0) return `${hours}:${minutes - 1}:59`;
        if (hours > 0) return `${hours - 1}:59:59`;
        return "0:00:00";
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchResidentAndCandidates = async () => {
    setIsLoading(true);
    try {
      const residentResp = await axios.get('/resident/me');
      const resData: Resident = residentResp.data;
      setResident(resData);

      const candidatesResp = await axios.get('/admin/candidates');
      let allCandidates: Candidate[] =
        candidatesResp.data?.data ?? candidatesResp.data ?? [];

      // Filter candidates by resident location
      allCandidates = allCandidates.filter((c) => {
        if (!c.position) return false;
        if (c.position.level === 'national') return true;
        if (c.position.level === 'barangay') return c.barangay?.id === resData.barangay_id;
        if (c.position.level === 'city') return c.city?.id === resData.city_id;
        return false;
      });

      setCandidates(allCandidates);
    } catch (error) {
      toast.error('Failed to load resident or candidates.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (positionId: string, candidateId: string) => {
    const chosenPosition = candidates.find((c) => c.position?.id === positionId);
    const posName = normalize(chosenPosition?.position?.name ?? '');
    const limit = positionLimits[posName] ?? 1;

    const current = selectedVotes[positionId] ?? [];

    // Unselect if already chosen
    if (current.includes(candidateId)) {
      setSelectedVotes((prev) => ({
        ...prev,
        [positionId]: current.filter((id) => id !== candidateId),
      }));
      return;
    }

    if (current.length >= limit) {
      toast.error(`You can only select ${limit} candidate(s) for ${chosenPosition?.position?.name}`);
      return;
    }

    setSelectedVotes((prev) => ({
      ...prev,
      [positionId]: [...current, candidateId],
    }));
  };

  const handleVote = async () => {
    if (Object.keys(selectedVotes).length === 0) {
      toast.error('You must select at least one candidate before submitting.');
      return;
    }

    // Check required exact counts
    const validationErrors: string[] = [];
    
    for (const [positionId, selected] of Object.entries(selectedVotes)) {
      const pos = candidates.find((c) => c.position?.id === positionId)?.position;
      if (!pos) continue;

      const norm = normalize(pos.name);
      if (requiredCounts[norm] && selected.length !== requiredCounts[norm]) {
        validationErrors.push(`${pos.name}: Must select exactly ${requiredCounts[norm]} candidates (currently ${selected.length})`);
      }
    }

    // Check for positions that require voting but have no selections
    const requiredPositions = Object.keys(requiredCounts);
    requiredPositions.forEach(posName => {
      const position = candidates.find(c => c.position && normalize(c.position.name) === posName)?.position;
      if (position && !selectedVotes[position.id]) {
        validationErrors.push(`${position.name}: Must select exactly ${requiredCounts[posName]} candidates`);
      }
    });

    if (validationErrors.length > 0) {
      toast.error(
        <div className="space-y-2">
          <div className="font-semibold flex items-center gap-2">
            <XCircle className="w-4 h-4" />
            Please complete your ballot:
          </div>
          {validationErrors.map((error, index) => (
            <div key={index} className="text-sm">• {error}</div>
          ))}
        </div>,
        { duration: 8000 }
      );
      return;
    }

    // Final confirmation
    if (!confirm('Are you sure you want to submit your votes? This action cannot be undone.')) {
      return;
    }

    setIsVoting(true);
    try {
      const votesPayload = Object.values(selectedVotes).flat().map((id) => ({
        candidate_id: id,
      }));

      await axios.post('/resident/vote', { votes: votesPayload });

      toast.success('🎉 Your votes have been successfully cast! Thank you for participating in the democratic process.');
      setSelectedVotes({});
      
      // Redirect or show success message
      setTimeout(() => {
        window.location.reload();
      }, 3000);
      
    } catch (error: any) {
      toast.error(error?.response?.data?.error || 'Failed to cast votes. Please try again.');
    } finally {
      setIsVoting(false);
    }
  };

  const getTotalSelectedVotes = () => {
    return Object.values(selectedVotes).flat().length;
  };

  const getVotingProgress = () => {
    const totalPositions = Object.keys(positionLimits).length;
    const votedPositions = Object.keys(selectedVotes).length;
    return (votedPositions / totalPositions) * 100;
  };

  // Check if all required positions are completed
  const isBallotComplete = () => {
    for (const [posName, requiredCount] of Object.entries(requiredCounts)) {
      const position = candidates.find(c => c.position && normalize(c.position.name) === posName)?.position;
      if (position) {
        const selected = selectedVotes[position.id] || [];
        if (selected.length !== requiredCount) {
          return false;
        }
      }
    }
    return true;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center py-16 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-lg rounded-2xl border border-purple-400/30 shadow-2xl">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-pink-400 mx-auto mb-6"></div>
            <p className="text-xl font-bold text-white mb-2">Loading Official Ballot</p>
            <p className="text-purple-200 text-base">Preparing your voting interface</p>
          </div>
        </div>
      </div>
    );
  }

  const levels: ('barangay' | 'city' | 'national')[] = ['national', 'city', 'barangay'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Voting Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl shadow-lg">
              <Vote className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white">Official Ballot</h1>
          </div>
          <p className="text-purple-200 text-lg">
            Republic of the Philippines • Commission on Elections
          </p>
        </div>

        {/* Voting Progress and Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Time Remaining Card */}
          <Card className="border-0 bg-slate-800/90 backdrop-blur-lg shadow-2xl border border-cyan-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-200 text-sm font-medium">Time Remaining</p>
                  <p className="text-2xl font-bold text-white font-mono">{timeRemaining}</p>
                  <p className="text-cyan-300 text-xs mt-1">Until polls close</p>
                </div>
                <Clock className="w-10 h-10 text-cyan-400 opacity-80" />
              </div>
            </CardContent>
          </Card>

          {/* Votes Selected Card */}
          <Card className="border-0 bg-slate-800/90 backdrop-blur-lg shadow-2xl border border-emerald-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-200 text-sm font-medium">Votes Selected</p>
                  <p className="text-2xl font-bold text-white">{getTotalSelectedVotes()}</p>
                  <p className="text-emerald-300 text-xs mt-1">Across all positions</p>
                </div>
                <CheckCircle2 className="w-10 h-10 text-emerald-400 opacity-80" />
              </div>
            </CardContent>
          </Card>

          {/* Ballot Progress Card */}
          <Card className="border-0 bg-slate-800/90 backdrop-blur-lg shadow-2xl border border-purple-500/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm font-medium">Ballot Progress</p>
                  <p className="text-2xl font-bold text-white">{Math.round(getVotingProgress())}%</p>
                  <Progress value={getVotingProgress()} className="mt-2 h-2 bg-slate-700" />
                </div>
                <FileText className="w-10 h-10 text-purple-400 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Voter Information */}
        <Card className="border-0 bg-slate-800/90 backdrop-blur-lg border border-cyan-500/30 shadow-2xl">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-xl border border-cyan-500/30">
                  <User className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="font-semibold text-white text-lg">{resident?.name}</p>
                  <p className="text-cyan-200 text-sm">
                    {resident?.barangay.name}, {resident?.city.name} • Precinct 0123A
                  </p>
                </div>
              </div>
              <Badge className="bg-emerald-600 text-white border-emerald-600 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Verified Voter
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Important Warning */}
        <Card className="border-0 bg-slate-800/90 backdrop-blur-lg border border-red-500/30 shadow-2xl">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white flex items-center gap-2 text-lg">
                  <Lock className="w-5 h-5" />
                  Important: Vote Cannot Be Changed
                </h4>
                <p className="text-red-200 text-sm mt-2">
                  Once you submit your ballot, your votes are final and cannot be modified. 
                  Review your selections carefully before proceeding.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Voting Requirements */}
        <Card className="border-0 bg-slate-800/90 backdrop-blur-lg border border-orange-500/30 shadow-2xl">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Target className="w-6 h-6 text-orange-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white flex items-center gap-2 text-lg">
                  Voting Requirements
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
                  <div className="text-sm">
                    <span className="font-semibold text-orange-200">National Level:</span>
                    <div className="text-orange-100 mt-1">
                      <div>• President: 1</div>
                      <div>• Vice President: 1</div>
                      <div>• Senators: 5</div>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-orange-200">City Level:</span>
                    <div className="text-orange-100 mt-1">
                      <div>• Mayor: 1</div>
                      <div>• Councilors: 5</div>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-orange-200">Barangay Level:</span>
                    <div className="text-orange-100 mt-1">
                      <div>• Barangay Captain: 1</div>
                      <div>• Barangay Kagawad: 5</div>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-orange-200">Total Votes:</span>
                    <div className="text-orange-100 mt-1">
                      <div>• Required: 19 votes</div>
                      <div>• Selected: {getTotalSelectedVotes()} votes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Voting Interface */}
        <Card className="border-0 bg-slate-800/90 backdrop-blur-lg shadow-2xl border border-purple-500/30">
          <CardHeader className="bg-slate-700/50 border-b border-purple-500/30 p-6">
            <div className="flex items-center gap-3">
              <Vote className="w-6 h-6 text-pink-400" />
              <h2 className="text-2xl font-bold text-white">Cast Your Vote</h2>
              <Badge className="bg-pink-600 text-white border-pink-600">
                COMELEC Official Ballot
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="p-6 space-y-8">
            {/* Render Levels */}
            {levels.map((level) => {
              const levelCandidates = candidates.filter((c) => c.position?.level === level);
              if (!levelCandidates.length) return null;

              // Group candidates by position
              const grouped: { [pos: string]: Candidate[] } = {};
              levelCandidates.forEach((c) => {
                const pos = normalize(c.position?.name ?? 'unknown');
                if (!grouped[pos]) grouped[pos] = [];
                grouped[pos].push(c);
              });

              return (
                <div key={level} className="space-y-6">
                  <div className="border-b border-purple-500/30 pb-4">
                    <h2 className="text-xl font-bold capitalize flex items-center gap-2 text-white">
                      {level === 'national' && <Crown className="w-5 h-5 text-yellow-400" />}
                      {level === 'city' && <Building className="w-5 h-5 text-green-400" />}
                      {level === 'barangay' && <MapPin className="w-5 h-5 text-orange-400" />}
                      {level.toUpperCase()} LEVEL ELECTIONS
                    </h2>
                  </div>

                  {Object.entries(grouped).map(([normalizedPos, cands]) => {
                    const posName = cands[0].position?.name ?? 'Unknown';
                    const posId = cands[0].position!.id;
                    const limit = positionLimits[normalizedPos] ?? 1;
                    const selected = selectedVotes[posId] ?? [];
                    const isRequired = requiredCounts[normalizedPos];
                    const isComplete = isRequired ? selected.length === isRequired : selected.length > 0;

                    return (
                      <div key={normalizedPos} className="space-y-4 p-6 bg-slate-700/50 rounded-xl border border-purple-500/20">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                          <div className="flex items-center gap-3">
                            {getPositionIcon(posName)}
                            <h3 className="font-semibold text-lg text-white">
                              {posName}
                            </h3>
                            <Badge className={isComplete ? "bg-emerald-600 text-white border-emerald-600" : "bg-cyan-600 text-white border-cyan-600"}>
                              {selected.length}/{limit} Selected
                              {isRequired && ` (Required: ${isRequired})`}
                            </Badge>
                          </div>
                          {isRequired && selected.length !== isRequired && (
                            <Badge className="bg-orange-600 text-white border-orange-600">
                              Select {isRequired - selected.length} more
                            </Badge>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                          {cands.map((candidate) => {
                            const selectedHere = selected.includes(candidate.id);
                            const disabled = !selectedHere && selected.length >= limit;

                            return (
                              <Card
                                key={candidate.id}
                                className={`border-2 transition-all duration-200 backdrop-blur-md ${
                                  selectedHere 
                                    ? 'border-emerald-500 bg-emerald-500/20 shadow-lg' 
                                    : disabled 
                                      ? 'border-slate-600 bg-slate-600/50 opacity-60' 
                                      : 'border-purple-500/30 bg-purple-500/10 hover:border-pink-500/50 hover:shadow-xl'
                                }`}
                              >
                                <CardContent className="p-4">
                                  <div className="flex flex-col items-center text-center space-y-3">
                                    {/* Candidate Photo/Icon */}
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${
                                      selectedHere ? 'bg-emerald-500/20 border-emerald-500' : 'bg-purple-500/20 border-purple-500/50'
                                    }`}>
                                      <User className={`w-8 h-8 ${
                                        selectedHere ? 'text-emerald-400' : 'text-pink-400'
                                      }`} />
                                    </div>

                                    {/* Candidate Info */}
                                    <div className="space-y-2 flex-1">
                                      <h4 className="font-semibold text-sm leading-tight text-white">
                                        {candidate.name ?? 'Unnamed Candidate'}
                                      </h4>
                                      
                                      {candidate.party && (
                                        <Badge className={getPartyColor(candidate.party)}>
                                          {candidate.party}
                                        </Badge>
                                      )}
                                      
                                      {candidate.is_incumbent && (
                                        <Badge className="bg-yellow-600 text-white border-yellow-600 text-xs">
                                          <Crown className="w-3 h-3 mr-1" />
                                          Incumbent
                                        </Badge>
                                      )}
                                    </div>

                                    {/* Vote Button */}
                                    <Button
                                      className={`w-full ${
                                        selectedHere
                                          ? 'bg-emerald-600 hover:bg-emerald-700'
                                          : 'bg-pink-600 hover:bg-pink-700'
                                      } text-white`}
                                      onClick={() => handleSelect(posId, candidate.id)}
                                      disabled={disabled}
                                      size="sm"
                                    >
                                      {selectedHere ? (
                                        <CheckCircle2 className="w-4 h-4 mr-1" />
                                      ) : (
                                        <Vote className="w-4 h-4 mr-1" />
                                      )}
                                      {selectedHere ? 'Selected' : 'Vote'}
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* Submit Section */}
            <div className="pt-6 border-t border-purple-500/30">
              <div className={`border rounded-xl p-6 mb-6 ${
                isBallotComplete() 
                  ? 'bg-emerald-500/20 border-emerald-500/30' 
                  : 'bg-orange-500/20 border-orange-500/30'
              }`}>
                <div className="flex items-center gap-4">
                  <Target className={`w-6 h-6 ${
                    isBallotComplete() ? 'text-emerald-400' : 'text-orange-400'
                  }`} />
                  <div>
                    <h4 className="font-semibold text-white text-lg">
                      {isBallotComplete() ? '✓ Ballot Complete' : '⚠ Ballot Incomplete'}
                    </h4>
                    <p className="text-white/80 text-sm mt-1">
                      {isBallotComplete() 
                        ? `You have selected all required ${getTotalSelectedVotes()} votes. Ready to submit!`
                        : `You have selected ${getTotalSelectedVotes()} votes. Please complete all required positions.`
                      }
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleVote}
                disabled={isVoting || !isBallotComplete()}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg font-semibold shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                size="lg"
              >
                {isVoting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Casting Your Votes...
                  </>
                ) : (
                  <>
                    <Vote className="w-5 h-5 mr-2" />
                    {isBallotComplete() ? 'Submit Official Ballot' : 'Complete Your Ballot First'}
                  </>
                )}
              </Button>
              
              <p className="text-center text-purple-300 text-sm mt-4">
                <Lock className="w-3 h-3 inline mr-1" />
                By submitting, you certify that these are your final votes and understand they cannot be changed.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VotingPanel;