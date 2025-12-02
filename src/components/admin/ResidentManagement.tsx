import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import axios from '@/lib/axios';
import { toast } from 'sonner';
import { 
  Users, 
  Trash2, 
  User, 
  Search,
  Filter,
  Download,
  Plus,
  Mail,
  MapPin,
  Building,
  Shield,
  Eye,
  Edit,
  MoreHorizontal,
  UserCheck,
  UserX,
  BarChart3,
  Phone,
  Calendar,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Activity
} from 'lucide-react';

interface Resident {
  id: number;
  name: string;
  email: string;
  phone?: string;
  age?: number;
  barangay: { id: number; name: string };
  city: { id: number; name: string };
  is_registered?: boolean;
  has_voted?: boolean;
}

interface City {
  id: number;
  name: string;
}

interface Barangay {
  id: number;
  name: string;
}

const ResidentManagement = () => {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [barangays, setBarangays] = useState<Barangay[]>([]);
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedBarangay, setSelectedBarangay] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedResident, setSelectedResident] = useState<Resident | null>(null);

  useEffect(() => {
    fetchCities();
    fetchBarangays();
    fetchResidents();
  }, []);

  useEffect(() => {
    if (selectedCity && selectedCity !== "all") {
      fetchBarangays(selectedCity);
    }
    fetchResidents();
  }, [selectedCity, selectedBarangay]);

  const fetchCities = async () => {
    try {
      const response = await axios.get('/admin/cities');
      setCities(response.data.data || response.data);
    } catch (error) {
      toast.error('Failed to load cities');
    }
  };

  const fetchBarangays = async (cityId?: string) => {
    try {
      const params = cityId && cityId !== "all" ? { city_id: cityId } : {};
      const response = await axios.get('/admin/barangays', { params });
      setBarangays(response.data.data || response.data);
    } catch {
      toast.error('Failed to load barangays');
    }
  };

  const fetchResidents = async () => {
    try {
      setIsLoading(true);
      const params: any = {};
      if (selectedCity && selectedCity !== "all") params.city_id = selectedCity;
      if (selectedBarangay && selectedBarangay !== "all") params.barangay_id = selectedBarangay;
      if (searchTerm) params.search = searchTerm;

      const response = await axios.get('/admin/residents', { params });
      setResidents(response.data.data || response.data);
    } catch {
      toast.error('Failed to load residents');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = async () => {
    try {
      setIsRefreshing(true);
      await fetchResidents();
      toast.success('Data refreshed successfully');
    } catch {
      toast.error('Failed to refresh data');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this resident?')) return;

    try {
      await axios.delete(`/admin/residents/${id}`);
      toast.success('Resident deleted successfully');
      fetchResidents();
    } catch {
      toast.error('Failed to delete resident');
    }
  };

  const exportResidents = () => {
    toast.success('Exporting resident data...');
    // Implement export functionality
  };

  const getCityColor = (cityName: string) => {
    const colors: Record<string, string> = {
      "Cagayan de Oro City": "text-yellow-400 bg-yellow-500/20 border-yellow-500/30",
      "Iligan City": "text-blue-400 bg-blue-500/20 border-blue-500/30",
      "Bukidnon": "text-emerald-400 bg-emerald-500/20 border-emerald-500/30",
      "Misamis Oriental": "text-purple-400 bg-purple-500/20 border-purple-500/30",
    };
    return colors[cityName] || "text-cyan-400 bg-cyan-500/20 border-cyan-500/30";
  };

  const getStatusBadge = (resident: Resident) => {
    if (resident.has_voted) {
      return <Badge className="bg-emerald-500/20 text-emerald-100 border-emerald-500/30 flex items-center gap-1">
        <UserCheck className="w-3 h-3" />
        Voted
      </Badge>;
    }
    if (resident.is_registered) {
      return <Badge variant="outline" className="bg-cyan-500/20 text-cyan-100 border-cyan-500/30 flex items-center gap-1">
        <Shield className="w-3 h-3" />
        Registered
      </Badge>;
    }
    return <Badge variant="secondary" className="bg-slate-500/20 text-slate-300 border-slate-500/30 flex items-center gap-1">
      <UserX className="w-3 h-3" />
      Unregistered
    </Badge>;
  };

  const filteredResidents = residents.filter(resident =>
    resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-cyan-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-400 text-sm font-medium">Total Residents</p>
                  <p className="text-3xl font-bold text-cyan-300">{residents.length}</p>
                  <p className="text-cyan-500 text-xs mt-1">Registered in system</p>
                </div>
                <Users className="w-10 h-10 text-cyan-500 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-emerald-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-400 text-sm font-medium">Registered Voters</p>
                  <p className="text-3xl font-bold text-emerald-300">
                    {residents.filter(r => r.is_registered).length}
                  </p>
                  <p className="text-emerald-500 text-xs mt-1">Eligible to vote</p>
                </div>
                <UserCheck className="w-10 h-10 text-emerald-500 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-purple-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-400 text-sm font-medium">Cities Covered</p>
                  <p className="text-3xl font-bold text-purple-300">
                    {[...new Set(residents.map(r => r.city.name))].length}
                  </p>
                  <p className="text-purple-500 text-xs mt-1">Active municipalities</p>
                </div>
                <Building className="w-10 h-10 text-purple-500 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-2xl border border-orange-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-400 text-sm font-medium">Barangays</p>
                  <p className="text-3xl font-bold text-orange-300">
                    {[...new Set(residents.map(r => r.barangay.name))].length}
                  </p>
                  <p className="text-orange-500 text-xs mt-1">Total precincts</p>
                </div>
                <MapPin className="w-10 h-10 text-orange-500 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

      {/* Main Card */}
      <Card className="border-0 bg-slate-800/80 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold text-cyan-50">
              <Users className="w-8 h-8 text-cyan-400" />
              Resident Management System
              <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-100 border-cyan-500/30">
                {filteredResidents.length} residents
              </Badge>
            </CardTitle>

            <div className="flex flex-col sm:flex-row gap-3">
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Filters and Search */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-cyan-400" />
              <Input
                placeholder="Search residents by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 bg-slate-700/50 border-slate-600/50 text-cyan-50 placeholder-cyan-300/50 focus:border-cyan-500"
              />
            </div>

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
                  <SelectItem key={city.id} value={city.id.toString()}>
                    {city.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedBarangay} onValueChange={setSelectedBarangay}>
              <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-cyan-50">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <SelectValue placeholder="All Barangays" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Barangays</SelectItem>
                {barangays.map((barangay) => (
                  <SelectItem key={barangay.id} value={barangay.id.toString()}>
                    {barangay.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              onClick={fetchResidents} 
              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700"
            >
              <Filter className="w-4 h-4" />
              Apply Filters
            </Button>
          </div>

          {/* Residents Table */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
              <p className="text-cyan-100 text-lg">Loading residents data...</p>
              <p className="text-cyan-200 text-sm mt-1">Please wait while we fetch the records</p>
            </div>
          ) : (
            <div className="border border-slate-600/50 rounded-lg overflow-hidden bg-slate-700/30">
              <Table>
                <TableHeader className="bg-slate-700/50">
                  <TableRow>
                    <TableHead className="font-semibold text-cyan-100">Resident Profile</TableHead>
                    <TableHead className="font-semibold text-cyan-100">Contact Information</TableHead>
                    <TableHead className="font-semibold text-cyan-100">Geographic Location</TableHead>
                    <TableHead className="font-semibold text-cyan-100">Voting Status</TableHead>
                    <TableHead className="font-semibold text-cyan-100 text-right">Administrative Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filteredResidents.map((resident) => (
                    <TableRow key={resident.id} className="border-slate-600/50 hover:bg-slate-600/30 transition group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${getCityColor(resident.city.name).split(' ')[2]}`}>
                            <User className={`w-5 h-5 ${getCityColor(resident.city.name).split(' ')[0]}`} />
                          </div>
                          <div>
                            <div className="font-semibold text-cyan-50 flex items-center gap-2">
                              {resident.name}
                              {resident.has_voted && (
                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                              )}
                            </div>
                            <div className="text-cyan-300 text-sm flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Age: {resident.age || 'Not specified'}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-cyan-100 text-sm">
                            <Mail className="w-3 h-3 text-cyan-400" />
                            {resident.email}
                          </div>
                          {resident.phone && (
                            <div className="flex items-center gap-2 text-cyan-300 text-sm">
                              <Phone className="w-3 h-3" />
                              {resident.phone}
                            </div>
                          )}
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="space-y-2">
                          <Badge variant="outline" className={`${getCityColor(resident.city.name)} flex items-center gap-1`}>
                            <Building className="w-3 h-3" />
                            {resident.city.name}
                          </Badge>
                          <div className="flex items-center gap-1 text-cyan-300 text-sm">
                            <MapPin className="w-3 h-3" />
                            {resident.barangay.name}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        {getStatusBadge(resident)}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-all border-cyan-500/30 text-cyan-100 hover:bg-cyan-500/20"
                            onClick={() => setSelectedResident(resident)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-all border-blue-500/30 text-blue-100 hover:bg-blue-500/20"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(resident.id)}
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

              {filteredResidents.length === 0 && (
                <div className="text-center py-12 text-cyan-300">
                  <User className="w-16 h-16 mx-auto mb-4 text-cyan-400/50" />
                  <p className="text-lg font-medium text-cyan-100">No residents found</p>
                  <p className="text-sm mt-1">Try adjusting your search criteria or filters</p>
                  <Button 
                    variant="outline" 
                    className="mt-4 border-cyan-500/30 text-cyan-100 hover:bg-cyan-500/20"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCity('all');
                      setSelectedBarangay('all');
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

export default ResidentManagement;