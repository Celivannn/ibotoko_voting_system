import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';
import axios from '@/lib/axios';
import { toast } from 'sonner';
import { 
  UserCheck, 
  Trash2, 
  User, 
  Search,
  Filter,
  Download,
  Plus,
  MapPin,
  Building,
  Shield,
  Eye,
  Edit,
  Award,
  Vote,
  Target,
  BarChart3,
  Users,
  Crown,
  Flag,
  MoreHorizontal,
  RefreshCw,
  TrendingUp,
  ShieldCheck,
  Calendar,
  X,
  Loader2,
  AlertCircle,
  Save,
  UserPlus
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

interface Candidate {
  id: string;
  name: string;
  resident_id: string;
  position: { id: string; name: string } | null;
  city: { id: string; name: string } | null;
  barangay: { id: string; name: string } | null;
  election: { id: string; name: string; level: string } | null;
  party?: string;
  votes?: number;
  is_incumbent?: boolean;
}

interface City {
  id: string;
  name: string;
}

interface Position {
  id: string;
  name: string;
}

interface Election {
  id: string;
  name: string;
  level: 'barangay' | 'city' | 'national';
  start_date: string;
  end_date: string;
  status?: string;
}

interface Resident {
  id: string;
  name: string;
}

interface Barangay {
  id: string;
  name: string;
  city_id?: string;
}

// Election Form Schema
const electionFormSchema = z.object({
  name: z.string().min(3, 'Election name must be at least 3 characters'),
  level: z.enum(['barangay', 'city', 'national']),
  start_date: z.string().min(1, 'Start date is required'),
  end_date: z.string().min(1, 'End date is required'),
});

// Candidate Form Schema - updated to handle 'none' values
const candidateFormSchema = z.object({
  resident_id: z.string().min(1, 'Resident is required'),
  position_id: z.string().min(1, 'Position is required'),
  city_id: z.string().optional(),
  barangay_id: z.string().optional(),
  election_id: z.string().optional(),
});

type ElectionFormValues = z.infer<typeof electionFormSchema>;
type CandidateFormValues = z.infer<typeof candidateFormSchema>;

const CandidateManagement = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);
  const [elections, setElections] = useState<Election[]>([]);
  const [residents, setResidents] = useState<Resident[]>([]);
  const [barangays, setBarangays] = useState<Barangay[]>([]);
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedPosition, setSelectedPosition] = useState('all');
  const [selectedElection, setSelectedElection] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Dialog states
  const [isElectionDialogOpen, setIsElectionDialogOpen] = useState(false);
  const [isCandidateDialogOpen, setIsCandidateDialogOpen] = useState(false);
  const [editingElection, setEditingElection] = useState<Election | null>(null);
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);

  // Forms
  const electionForm = useForm<ElectionFormValues>({
    resolver: zodResolver(electionFormSchema),
    defaultValues: {
      name: '',
      level: 'national',
      start_date: '',
      end_date: '',
    },
  });

  const candidateForm = useForm<CandidateFormValues>({
    resolver: zodResolver(candidateFormSchema),
    defaultValues: {
      resident_id: '',
      position_id: '',
      city_id: '',
      barangay_id: '',
      election_id: '',
    },
  });

  useEffect(() => {
    fetchCities();
    fetchPositions();
    fetchElections();
    fetchResidents();
    fetchBarangays();
    fetchCandidates();
  }, []);

  useEffect(() => {
    fetchCandidates();
  }, [selectedCity, selectedPosition, selectedElection]);

  const fetchCities = async () => {
    try {
      const response = await axios.get('/admin/cities');
      setCities(response.data.data || response.data);
    } catch (error) {
      toast.error('Failed to load cities');
    }
  };

  const fetchBarangays = async () => {
    try {
      const response = await axios.get('/admin/barangays');
      setBarangays(response.data.data || response.data);
    } catch (error) {
      toast.error('Failed to load barangays');
    }
  };

  const fetchPositions = async () => {
    try {
      const response = await axios.get('/admin/positions');
      setPositions(response.data.data || response.data);
    } catch (error) {
      toast.error('Failed to load positions');
    }
  };

  const fetchElections = async () => {
    try {
      const response = await axios.get('/admin/elections');
      setElections(response.data.data || response.data);
    } catch (error) {
      toast.error('Failed to load elections');
    }
  };

  const fetchResidents = async () => {
    try {
      const response = await axios.get('/admin/residents');
      setResidents(response.data.data || response.data);
    } catch (error) {
      toast.error('Failed to load residents');
    }
  };

  const fetchCandidates = async () => {
    try {
      setIsLoading(true);
      const params: any = {};
      if (selectedCity && selectedCity !== "all") params.city_id = selectedCity;
      if (selectedPosition && selectedPosition !== "all") params.position_id = selectedPosition;
      if (selectedElection && selectedElection !== "all") params.election_id = selectedElection;
      if (searchTerm) params.search = searchTerm;

      const response = await axios.get('/admin/candidates', { params });
      setCandidates(response.data.data || response.data);
    } catch (error) {
      toast.error('Failed to load candidates');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = async () => {
    try {
      setIsRefreshing(true);
      await fetchCandidates();
      await fetchElections();
      toast.success('Data refreshed successfully');
    } catch {
      toast.error('Failed to refresh data');
    } finally {
      setIsRefreshing(false);
    }
  };

  const exportCandidates = () => {
    try {
      const headers = ['Name', 'Position', 'City', 'Barangay', 'Election', 'Party', 'Votes', 'Incumbent'];
      const csvData = [
        headers.join(','),
        ...candidates.map(candidate => [
          `"${candidate.name}"`,
          `"${candidate.position?.name || 'N/A'}"`,
          `"${candidate.city?.name || 'National'}"`,
          `"${candidate.barangay?.name || 'N/A'}"`,
          `"${candidate.election?.name || 'No Election'}"`,
          `"${candidate.party || 'Independent'}"`,
          candidate.votes || 0,
          candidate.is_incumbent ? 'Yes' : 'No'
        ].join(','))
      ].join('\n');

      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `candidates_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Candidate data exported successfully');
    } catch (error) {
      toast.error('Failed to export candidate data');
      console.error('Export error:', error);
    }
  };

  // Election CRUD Operations
  const handleCreateElection = async (data: ElectionFormValues) => {
    try {
      await axios.post('/admin/elections', data);
      toast.success('Election created successfully');
      setIsElectionDialogOpen(false);
      electionForm.reset();
      fetchElections();
    } catch (error) {
      toast.error('Failed to create election');
    }
  };

  const handleUpdateElection = async (data: ElectionFormValues) => {
    if (!editingElection) return;
    
    try {
      await axios.put(`/admin/elections/${editingElection.id}`, data);
      toast.success('Election updated successfully');
      setIsElectionDialogOpen(false);
      setEditingElection(null);
      electionForm.reset();
      fetchElections();
    } catch (error) {
      toast.error('Failed to update election');
    }
  };

  const handleDeleteElection = async (id: string) => {
    if (!confirm('Are you sure you want to delete this election? This will also remove all associated candidates.')) return;

    try {
      await axios.delete(`/admin/elections/${id}`);
      toast.success('Election deleted successfully');
      fetchElections();
      fetchCandidates();
    } catch (error) {
      toast.error('Failed to delete election');
    }
  };

  const openEditElectionDialog = (election: Election) => {
    setEditingElection(election);
    electionForm.reset({
      name: election.name,
      level: election.level,
      start_date: election.start_date.split('T')[0],
      end_date: election.end_date.split('T')[0],
    });
    setIsElectionDialogOpen(true);
  };

  // Helper function to convert 'none' to null for API
  const prepareCandidateData = (data: CandidateFormValues) => {
    return {
      resident_id: data.resident_id,
      position_id: data.position_id,
      city_id: data.city_id === 'none' ? null : data.city_id,
      barangay_id: data.barangay_id === 'none' ? null : data.barangay_id,
      election_id: data.election_id === 'none' ? null : data.election_id,
    };
  };

  // Candidate CRUD Operations
  const handleCreateCandidate = async (data: CandidateFormValues) => {
    try {
      console.log('Creating candidate with data:', data);
      
      const candidateData = prepareCandidateData(data);
      
      console.log('Sending candidate data:', candidateData);
      
      const response = await axios.post('/admin/candidates', candidateData);
      console.log('Candidate creation response:', response.data);
      
      toast.success('Candidate added successfully');
      setIsCandidateDialogOpen(false);
      candidateForm.reset();
      fetchCandidates();
    } catch (error: any) {
      console.error('Candidate creation error:', error);
      
      if (error.response?.data?.errors) {
        Object.values(error.response.data.errors).forEach((err: any) => {
          toast.error(err[0]);
        });
      } else {
        toast.error('Failed to add candidate: ' + (error.message || 'Unknown error'));
      }
    }
  };

  const handleUpdateCandidate = async (data: CandidateFormValues) => {
    if (!editingCandidate) return;
    
    try {
      const candidateData = prepareCandidateData(data);
      
      await axios.put(`/admin/candidates/${editingCandidate.id}`, candidateData);
      toast.success('Candidate updated successfully');
      setIsCandidateDialogOpen(false);
      setEditingCandidate(null);
      candidateForm.reset();
      fetchCandidates();
    } catch (error: any) {
      if (error.response?.data?.errors) {
        Object.values(error.response.data.errors).forEach((err: any) => {
          toast.error(err[0]);
        });
      } else {
        toast.error('Failed to update candidate: ' + (error.message || 'Unknown error'));
      }
    }
  };

  const handleDeleteCandidate = async (id: string) => {
    if (!confirm('Are you sure you want to delete this candidate?')) return;

    try {
      await axios.delete(`/admin/candidates/${id}`);
      toast.success('Candidate deleted successfully');
      fetchCandidates();
    } catch (error) {
      toast.error('Failed to delete candidate');
    }
  };

  const openEditCandidateDialog = (candidate: Candidate) => {
    setEditingCandidate(candidate);
    candidateForm.reset({
      resident_id: candidate.resident_id,
      position_id: candidate.position?.id || '',
      city_id: candidate.city?.id || 'none',
      barangay_id: candidate.barangay?.id || 'none',
      election_id: candidate.election?.id || 'none',
    });
    setIsCandidateDialogOpen(true);
  };

  // Filter candidates by selected election level
  const getFilteredCandidatesByElectionLevel = () => {
    if (selectedElection === 'all') return candidates;
    
    const selectedElectionObj = elections.find(e => e.id === selectedElection);
    if (!selectedElectionObj) return candidates;

    return candidates.filter(candidate => 
      candidate.election?.id === selectedElection
    );
  };

  const getPositionColor = (positionName: string | null) => {
    if (!positionName) return "text-cyan-400 bg-cyan-500/20 border-cyan-500/30";
    
    const colors: Record<string, string> = {
      "President": "text-red-400 bg-red-500/20 border-red-500/30",
      "Vice President": "text-orange-400 bg-orange-500/20 border-orange-500/30",
      "Senator": "text-purple-400 bg-purple-500/20 border-purple-500/30",
      "Mayor": "text-emerald-400 bg-emerald-500/20 border-emerald-500/30",
      "Governor": "text-blue-400 bg-blue-500/20 border-blue-500/30",
      "Congressman": "text-indigo-400 bg-indigo-500/20 border-indigo-500/30",
    };
    return colors[positionName] || "text-cyan-400 bg-cyan-500/20 border-cyan-500/30";
  };

  const getPositionIcon = (positionName: string | null) => {
    if (!positionName) return <Target className="w-4 h-4 text-cyan-400" />;
    
    const icons: Record<string, JSX.Element> = {
      "President": <Flag className="w-4 h-4 text-red-400" />,
      "Vice President": <Shield className="w-4 h-4 text-orange-400" />,
      "Senator": <Award className="w-4 h-4 text-purple-400" />,
      "Mayor": <Building className="w-4 h-4 text-emerald-400" />,
      "Governor": <Crown className="w-4 h-4 text-blue-400" />,
      "Congressman": <UserCheck className="w-4 h-4 text-indigo-400" />,
    };
    return icons[positionName] || <Target className="w-4 h-4 text-cyan-400" />;
  };

  const getPartyColor = (party: string = 'Independent') => {
    const colors: Record<string, string> = {
      "Nacionalista": "bg-blue-500/20 text-blue-100 border-blue-500/30",
      "Liberal": "bg-yellow-500/20 text-yellow-100 border-yellow-500/30",
      "PDP-Laban": "bg-red-500/20 text-red-100 border-red-500/30",
      "NPC": "bg-emerald-500/20 text-emerald-100 border-emerald-500/30",
      "Independent": "bg-slate-500/20 text-slate-300 border-slate-500/30",
    };
    return colors[party] || "bg-slate-500/20 text-slate-300 border-slate-500/30";
  };

  const getElectionLevelBadge = (level: string) => {
    const styles = {
      barangay: "bg-green-500/20 text-green-100 border-green-500/30",
      city: "bg-blue-500/20 text-blue-100 border-blue-500/30",
      national: "bg-purple-500/20 text-purple-100 border-purple-500/30",
    };
    return styles[level as keyof typeof styles] || "bg-slate-500/20 text-slate-300 border-slate-500/30";
  };

  const filteredCandidates = getFilteredCandidatesByElectionLevel().filter(candidate => {
    if (!searchTerm) return true;
    
    const searchLower = searchTerm.toLowerCase();
    
    const nameMatch = candidate.name?.toLowerCase().includes(searchLower) || false;
    const positionMatch = candidate.position?.name?.toLowerCase().includes(searchLower) || false;
    const cityMatch = candidate.city?.name?.toLowerCase().includes(searchLower) || false;
    const barangayMatch = candidate.barangay?.name?.toLowerCase().includes(searchLower) || false;
    const partyMatch = candidate.party?.toLowerCase().includes(searchLower) || false;
    const electionMatch = candidate.election?.name?.toLowerCase().includes(searchLower) || false;
    
    return nameMatch || positionMatch || cityMatch || barangayMatch || partyMatch || electionMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-cyan-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-400 text-sm font-medium">Total Candidates</p>
                <p className="text-3xl font-bold text-cyan-300">{candidates.length}</p>
                <p className="text-cyan-500 text-xs mt-1">Registered nationwide</p>
              </div>
              <Users className="w-10 h-10 text-cyan-500 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-emerald-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-400 text-sm font-medium">Positions</p>
                <p className="text-3xl font-bold text-emerald-300">
                  {[...new Set(candidates.map(c => c.position?.name).filter(Boolean))].length}
                </p>
                <p className="text-emerald-500 text-xs mt-1">Different roles</p>
              </div>
              <Award className="w-10 h-10 text-emerald-500 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-purple-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-400 text-sm font-medium">Elections</p>
                <p className="text-3xl font-bold text-purple-300">{elections.length}</p>
                <p className="text-purple-500 text-xs mt-1">Active elections</p>
              </div>
              <Calendar className="w-10 h-10 text-purple-500 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-orange-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-400 text-sm font-medium">Incumbents</p>
                <p className="text-3xl font-bold text-orange-300">
                  {candidates.filter(c => c.is_incumbent).length}
                </p>
                <p className="text-orange-500 text-xs mt-1">Current office holders</p>
              </div>
              <Crown className="w-10 h-10 text-orange-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Card */}
      <Card className="border-0 bg-slate-800/80 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold text-cyan-50">
              <UserCheck className="w-8 h-8 text-cyan-400" />
              Candidate Management System
              <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-100 border-cyan-500/30">
                {filteredCandidates.length} candidates
              </Badge>
            </CardTitle>

            <div className="flex flex-col sm:flex-row gap-3">
              {/* New Election Button */}
              <Dialog open={isElectionDialogOpen} onOpenChange={setIsElectionDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700">
                    <Calendar className="w-4 h-4" />
                    New Election
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700 text-cyan-50">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-cyan-100">
                      {editingElection ? 'Edit Election' : 'Create New Election'}
                    </DialogTitle>
                    <DialogDescription className="text-cyan-300">
                      {editingElection ? 'Update election details' : 'Setup a new election with date ranges'}
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...electionForm}>
                    <form onSubmit={electionForm.handleSubmit(editingElection ? handleUpdateElection : handleCreateElection)} className="space-y-4">
                      <FormField
                        control={electionForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-cyan-200">Election Name</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Enter election name" 
                                className="bg-slate-700/50 border-slate-600 text-cyan-50"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={electionForm.control}
                        name="level"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-cyan-200">Election Level</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-slate-700/50 border-slate-600 text-cyan-50">
                                  <SelectValue placeholder="Select election level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-slate-700 border-slate-600 text-cyan-50">
                                <SelectItem value="barangay">Barangay Level</SelectItem>
                                <SelectItem value="city">City Level</SelectItem>
                                <SelectItem value="national">National Level</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={electionForm.control}
                          name="start_date"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-cyan-200">Start Date</FormLabel>
                              <FormControl>
                                <Input 
                                  type="date"
                                  className="bg-slate-700/50 border-slate-600 text-cyan-50"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={electionForm.control}
                          name="end_date"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-cyan-200">End Date</FormLabel>
                              <FormControl>
                                <Input 
                                  type="date"
                                  className="bg-slate-700/50 border-slate-600 text-cyan-50"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <DialogFooter>
                        <Button 
                          type="button" 
                          variant="outline" 
                          className="border-slate-600 text-cyan-100 hover:bg-slate-700"
                          onClick={() => {
                            setIsElectionDialogOpen(false);
                            setEditingElection(null);
                            electionForm.reset();
                          }}
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit"
                          className="bg-purple-600 hover:bg-purple-700"
                        >
                          {editingElection ? 'Update Election' : 'Create Election'}
                        </Button>
                      </DialogFooter>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>

              {/* Add Candidate Button */}
              <Dialog open={isCandidateDialogOpen} onOpenChange={setIsCandidateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700">
                    <UserPlus className="w-4 h-4" />
                    Add Candidate
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700 text-cyan-50 max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-cyan-100">
                      {editingCandidate ? 'Edit Candidate' : 'Add New Candidate'}
                    </DialogTitle>
                    <DialogDescription className="text-cyan-300">
                      {editingCandidate ? 'Update candidate details' : 'Register a new candidate for an election'}
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...candidateForm}>
                    <form onSubmit={candidateForm.handleSubmit(editingCandidate ? handleUpdateCandidate : handleCreateCandidate)} className="space-y-4">
                      <FormField
                        control={candidateForm.control}
                        name="resident_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-cyan-200">Select Resident</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-slate-700/50 border-slate-600 text-cyan-50">
                                  <SelectValue placeholder="Select a resident" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-slate-700 border-slate-600 text-cyan-50">
                                {residents.map((resident) => (
                                  <SelectItem key={resident.id} value={resident.id}>
                                    {resident.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={candidateForm.control}
                        name="position_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-cyan-200">Position</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-slate-700/50 border-slate-600 text-cyan-50">
                                  <SelectValue placeholder="Select position" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-slate-700 border-slate-600 text-cyan-50">
                                {positions.map((position) => (
                                  <SelectItem key={position.id} value={position.id}>
                                    {position.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={candidateForm.control}
                        name="election_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-cyan-200">Election</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value || 'none'}>
                              <FormControl>
                                <SelectTrigger className="bg-slate-700/50 border-slate-600 text-cyan-50">
                                  <SelectValue placeholder="Select election (optional)" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="bg-slate-700 border-slate-600 text-cyan-50">
                                <SelectItem value="none">No Election</SelectItem>
                                {elections.map((election) => (
                                  <SelectItem key={election.id} value={election.id}>
                                    {election.name} ({election.level})
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={candidateForm.control}
                          name="city_id"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-cyan-200">City</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value || 'none'}>
                                <FormControl>
                                  <SelectTrigger className="bg-slate-700/50 border-slate-600 text-cyan-50">
                                    <SelectValue placeholder="Select city (optional)" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-700 border-slate-600 text-cyan-50">
                                  <SelectItem value="none">No City</SelectItem>
                                  {cities.map((city) => (
                                    <SelectItem key={city.id} value={city.id}>
                                      {city.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={candidateForm.control}
                          name="barangay_id"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-cyan-200">Barangay</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value || 'none'}>
                                <FormControl>
                                  <SelectTrigger className="bg-slate-700/50 border-slate-600 text-cyan-50">
                                    <SelectValue placeholder="Select barangay (optional)" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-700 border-slate-600 text-cyan-50">
                                  <SelectItem value="none">No Barangay</SelectItem>
                                  {barangays.map((barangay) => (
                                    <SelectItem key={barangay.id} value={barangay.id}>
                                      {barangay.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <DialogFooter>
                        <Button 
                          type="button" 
                          variant="outline" 
                          className="border-slate-600 text-cyan-100 hover:bg-slate-700"
                          onClick={() => {
                            setIsCandidateDialogOpen(false);
                            setEditingCandidate(null);
                            candidateForm.reset();
                          }}
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit"
                          className="bg-cyan-600 hover:bg-cyan-700"
                        >
                          {editingCandidate ? 'Update Candidate' : 'Add Candidate'}
                        </Button>
                      </DialogFooter>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>

              {/* Refresh Button */}
              <Button 
                onClick={refreshData} 
                variant="outline"
                className="flex items-center gap-2 border-slate-600 text-cyan-100 hover:bg-slate-700"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Election Filter Section */}
          <div className="mb-6 p-4 bg-slate-700/30 rounded-lg border border-slate-600/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold text-cyan-100">Election Management</h3>
              </div>
              <div className="flex items-center gap-2 text-sm text-cyan-300">
                <span className="flex items-center gap-1">
                  <Badge className="bg-green-500/20 text-green-100 border-green-500/30">Barangay</Badge>
                  <Badge className="bg-blue-500/20 text-blue-100 border-blue-500/30">City</Badge>
                  <Badge className="bg-purple-500/20 text-purple-100 border-purple-500/30">National</Badge>
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <Select value={selectedElection} onValueChange={setSelectedElection}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-cyan-50">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <SelectValue placeholder="All Elections" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Elections</SelectItem>
                  {elections.map((election) => (
                    <SelectItem key={election.id} value={election.id}>
                      <div className="flex items-center justify-between">
                        <span>{election.name}</span>
                        <Badge className={`ml-2 ${getElectionLevelBadge(election.level)}`}>
                          {election.level}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-cyan-50">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-cyan-400" />
                    <SelectValue placeholder="All Cities" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {cities.map((city) => (
                    <SelectItem key={city.id} value={city.id}>
                      {city.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedPosition} onValueChange={setSelectedPosition}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-cyan-50">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <SelectValue placeholder="All Positions" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Positions</SelectItem>
                  {positions.map((position) => (
                    <SelectItem key={position.id} value={position.id}>
                      {position.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Elections List */}
            {elections.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-medium text-cyan-300 mb-2">Active Elections:</h4>
                <div className="flex flex-wrap gap-2">
                  {elections.map((election) => (
                    <Badge 
                      key={election.id}
                      variant="outline" 
                      className={`${getElectionLevelBadge(election.level)} flex items-center gap-1 cursor-pointer hover:opacity-80`}
                    >
                      <Calendar className="w-3 h-3" />
                      {election.name}
                      <div className="flex items-center gap-1 ml-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-4 w-4 p-0 hover:bg-transparent hover:text-cyan-100"
                          onClick={() => openEditElectionDialog(election)}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-4 w-4 p-0 hover:bg-transparent hover:text-red-100"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-slate-800 border-slate-700">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="text-cyan-100">Delete Election</AlertDialogTitle>
                              <AlertDialogDescription className="text-cyan-300">
                                Are you sure you want to delete "{election.name}"? This action cannot be undone and will remove all associated candidates.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="border-slate-600 text-cyan-100 hover:bg-slate-700">
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleDeleteElection(election.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Filters and Search */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-cyan-400" />
              <Input
                placeholder="Search candidates by name, position, or party..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 bg-slate-700/50 border-slate-600/50 text-cyan-50 placeholder-cyan-300/50 focus:border-cyan-500"
              />
            </div>

            <Button 
              onClick={fetchCandidates} 
              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700"
            >
              <Filter className="w-4 h-4" />
              Apply Filters
            </Button>

            <Button 
              onClick={exportCandidates} 
              variant="outline"
              className="flex items-center gap-2 border-slate-600 text-cyan-100 hover:bg-slate-700"
            >
              <Download className="w-4 h-4" />
              Export Data
            </Button>
          </div>

          {/* Candidates Table */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
              <p className="text-cyan-100 text-lg">Loading candidate data...</p>
              <p className="text-cyan-200 text-sm mt-1">Please wait while we fetch the records</p>
            </div>
          ) : (
            <div className="border border-slate-600/50 rounded-lg overflow-hidden bg-slate-700/30">
              <Table>
                <TableHeader className="bg-slate-700/50">
                  <TableRow>
                    <TableHead className="font-semibold text-cyan-100">Candidate Profile</TableHead>
                    <TableHead className="font-semibold text-cyan-100">Political Position</TableHead>
                    <TableHead className="font-semibold text-cyan-100">Election Details</TableHead>
                    <TableHead className="font-semibold text-cyan-100">Geographic Location</TableHead>
                    <TableHead className="font-semibold text-cyan-100">Political Party</TableHead>
                    <TableHead className="font-semibold text-cyan-100 text-right">Administrative Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filteredCandidates.map((candidate) => (
                    <TableRow key={candidate.id} className="border-slate-600/50 hover:bg-slate-600/30 transition group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-full bg-cyan-500/20">
                            <User className="w-5 h-5 text-cyan-400" />
                          </div>
                          <div>
                            <div className="font-semibold text-cyan-50 flex items-center gap-2">
                              {candidate.name}
                              {candidate.is_incumbent && (
                                <Crown className="w-4 h-4 text-yellow-400" />
                              )}
                            </div>
                            {candidate.votes !== undefined && (
                              <div className="text-cyan-300 text-sm flex items-center gap-1">
                                <Vote className="w-3 h-3" />
                                {candidate.votes.toLocaleString()} votes
                              </div>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className={`${getPositionColor(candidate.position?.name || null)} flex items-center gap-1`}>
                          {getPositionIcon(candidate.position?.name || null)}
                          {candidate.position?.name || "No Position"}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        {candidate.election ? (
                          <div className="space-y-1">
                            <Badge className={`${getElectionLevelBadge(candidate.election.level)} flex items-center gap-1 w-fit`}>
                              <Calendar className="w-3 h-3" />
                              {candidate.election.name}
                            </Badge>
                            <div className="text-xs text-cyan-300">
                              Level: {candidate.election.level}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-sm">No Election Assigned</span>
                        )}
                      </TableCell>

                      <TableCell>
                        <div className="space-y-2">
                          <div className="flex items-center gap-1 text-cyan-100 text-sm">
                            <Building className="w-3 h-3 text-cyan-400" />
                            {candidate.city?.name || "National"}
                          </div>
                          {candidate.barangay?.name && (
                            <div className="flex items-center gap-1 text-cyan-300 text-sm">
                              <MapPin className="w-3 h-3" />
                              {candidate.barangay.name}
                            </div>
                          )}
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="secondary" className={getPartyColor(candidate.party)}>
                          {candidate.party || 'Independent'}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-all border-cyan-500/30 text-cyan-100 hover:bg-cyan-500/20"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEditCandidateDialog(candidate)}
                            className="opacity-0 group-hover:opacity-100 transition-all border-blue-500/30 text-blue-100 hover:bg-blue-500/20"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteCandidate(candidate.id)}
                            className="flex items-center gap-1 bg-red-500/20 hover:bg-red-500/30 border-red-500/30 text-red-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {filteredCandidates.length === 0 && (
                <div className="text-center py-12 text-cyan-300">
                  <UserCheck className="w-16 h-16 mx-auto mb-4 text-cyan-400/50" />
                  <p className="text-lg font-medium text-cyan-100">No candidates found</p>
                  <p className="text-sm mt-1">Try adjusting your search criteria or filters</p>
                  <Button 
                    variant="outline" 
                    className="mt-4 border-cyan-500/30 text-cyan-100 hover:bg-cyan-500/20"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCity('all');
                      setSelectedPosition('all');
                      setSelectedElection('all');
                    }}
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CandidateManagement;