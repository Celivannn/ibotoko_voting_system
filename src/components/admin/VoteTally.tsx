import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import axios from "@/lib/axios";
import { toast } from "sonner";
import { 
  BarChart3, 
  User2, 
  Users, 
  Vote, 
  Shield, 
  Flag, 
  Building, 
  MapPin,
  Trophy,
  TrendingUp,
  Target,
  CheckCircle2,
  Clock,
  BarChart,
  PieChart,
  Activity,
  Crown,
  Award,
  TrendingDown,
  RefreshCw,
  Grip
} from "lucide-react";
import clsx from "clsx";

interface TallyItem {
  name: string;
  position: string;
  votes: number;
  party?: string;
}

const VoteTally = () => {
  const [national, setNational] = useState<TallyItem[]>([]);
  const [city, setCity] = useState<TallyItem[]>([]);
  const [barangay, setBarangay] = useState<TallyItem[]>([]);
  const [cities, setCities] = useState<any[]>([]);
  const [barangays, setBarangays] = useState<any[]>([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedBarangay, setSelectedBarangay] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeView, setActiveView] = useState<"table" | "cards">("table");

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedCity) fetchCityTally(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    if (selectedBarangay) fetchBarangayTally(selectedBarangay);
  }, [selectedBarangay]);

  const fetchInitialData = async () => {
    try {
      setIsLoading(true);
      const [nationalRes, cityList, barangayList] = await Promise.all([
        axios.get("/admin/tally/national"),
        axios.get("/admin/cities"),
        axios.get("/admin/barangays"),
      ]);
      setNational(nationalRes.data);
      setCities(cityList.data);
      setBarangays(barangayList.data);
    } catch {
      toast.error("Failed to load initial vote tally data");
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = async () => {
    try {
      setIsRefreshing(true);
      await fetchInitialData();
      toast.success("Data refreshed successfully");
    } catch {
      toast.error("Failed to refresh data");
    } finally {
      setIsRefreshing(false);
    }
  };

  const fetchCityTally = async (cityId: string) => {
    try {
      const res = await axios.get(`/admin/tally/city?city_id=${cityId}`);
      setCity(res.data);
    } catch {
      toast.error("Failed to load city tally");
    }
  };

  const fetchBarangayTally = async (barangayId: string) => {
    try {
      const res = await axios.get(`/admin/tally/barangay?barangay_id=${barangayId}`);
      setBarangay(res.data);
    } catch {
      toast.error("Failed to load barangay tally");
    }
  };

  const getTotalVotes = (data: TallyItem[]) => {
    return data.reduce((sum, item) => sum + item.votes, 0);
  };

  // Group data by position
  const groupByPosition = (data: TallyItem[]) => {
    const grouped = data.reduce((acc, item) => {
      if (!acc[item.position]) {
        acc[item.position] = [];
      }
      acc[item.position].push(item);
      return acc;
    }, {} as Record<string, TallyItem[]>);

    // Sort each position group by votes
    Object.keys(grouped).forEach(position => {
      grouped[position].sort((a, b) => b.votes - a.votes);
    });

    return grouped;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <div className="text-cyan-100 text-lg font-medium flex items-center gap-2 justify-center">
            <Vote className="w-5 h-5" />
            Loading vote tally system...
          </div>
          <p className="text-cyan-200 text-sm mt-2">Please wait while we fetch the latest results</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-6 space-y-6">
      {/* Header Section */}
      <Card className="border-0 bg-slate-800/80 backdrop-blur-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full">
              <Vote className="w-8 h-8 text-white" />
            </div>
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div className="p-3 bg-gradient-to-br from-red-500 to-pink-500 rounded-full">
              <Flag className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="flex items-center justify-center gap-3 text-3xl font-bold text-cyan-50">
            <Crown className="w-8 h-8 text-yellow-400" />
            Live Election Tally System
            <Crown className="w-8 h-8 text-yellow-400" />
          </CardTitle>
          <p className="text-cyan-200 mt-2 flex items-center justify-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Real-time voting results grouped by position
          </p>
        </CardHeader>
      </Card>

      {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-xl border border-cyan-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-400 text-sm font-medium">National Votes</p>
                  <p className="text-3xl font-bold text-cyan-300">{getTotalVotes(national).toLocaleString()}</p>
                  <p className="text-cyan-500 text-xs mt-1">Total cast votes</p>
                </div>
                <Flag className="w-10 h-10 text-cyan-500 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-xl border border-emerald-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-400 text-sm font-medium">Positions</p>
                  <p className="text-3xl font-bold text-emerald-300">{Object.keys(groupByPosition(national)).length}</p>
                  <p className="text-emerald-500 text-xs mt-1">Different positions</p>
                </div>
                <Grip className="w-10 h-10 text-emerald-500 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-xl border border-purple-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-400 text-sm font-medium">Barangays</p>
                  <p className="text-3xl font-bold text-purple-300">{barangays.length}</p>
                  <p className="text-purple-500 text-xs mt-1">Total precincts</p>
                </div>
                <MapPin className="w-10 h-10 text-purple-500 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-slate-800 to-slate-900 backdrop-blur-md shadow-xl border border-orange-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-400 text-sm font-medium">Candidates</p>
                  <p className="text-3xl font-bold text-orange-300">{national.length}</p>
                  <p className="text-orange-500 text-xs mt-1">Running nationwide</p>
                </div>
                <Users className="w-10 h-10 text-orange-500 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>
      {/* Main Tally Card */}
      <Card className="border-0 bg-slate-800/80 backdrop-blur-md shadow-2xl">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold text-cyan-50">
              <BarChart3 className="w-8 h-8 text-cyan-400" />
              Live Vote Tally Dashboard
              <TrendingUp className="w-6 h-6 text-emerald-400" />
            </CardTitle>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-slate-700/50 rounded-lg p-1">
                <Badge 
                  variant={activeView === "table" ? "default" : "outline"}
                  className="cursor-pointer flex items-center gap-1 bg-cyan-600 hover:bg-cyan-700"
                  onClick={() => setActiveView("table")}
                >
                  <BarChart className="w-3 h-3" />
                  Table
                </Badge>
                <Badge 
                  variant={activeView === "cards" ? "default" : "outline"}
                  className="cursor-pointer flex items-center gap-1 border-cyan-500/30 text-cyan-100 hover:bg-cyan-500/20"
                  onClick={() => setActiveView("cards")}
                >
                  <PieChart className="w-3 h-3" />
                  Cards
                </Badge>
              </div>
              <Button 
                onClick={refreshData}
                disabled={isRefreshing}
                className="bg-cyan-600 hover:bg-cyan-700 text-white"
                size="sm"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="national">
            <TabsList className="grid w-full grid-cols-3 bg-slate-700/50 border border-slate-600/50">
              <TabsTrigger value="national" className="flex items-center gap-2 data-[state=active]:bg-cyan-600">
                <Flag className="w-4 h-4" />
                National
              </TabsTrigger>
              <TabsTrigger value="city" className="flex items-center gap-2 data-[state=active]:bg-emerald-600">
                <Building className="w-4 h-4" />
                City
              </TabsTrigger>
              <TabsTrigger value="barangay" className="flex items-center gap-2 data-[state=active]:bg-purple-600">
                <MapPin className="w-4 h-4" />
                Barangay
              </TabsTrigger>
            </TabsList>

            {/* NATIONAL */}
            <TabsContent value="national" className="mt-6">
              {activeView === "table" ? (
                <TallyTableByPosition data={national} title="National Results" />
              ) : (
                <TallyCardsByPosition data={national} title="National Results" />
              )}
            </TabsContent>

            {/* CITY */}
            <TabsContent value="city" className="mt-6">
              <div className="mb-6">
                <label className="block text-cyan-100 text-sm font-medium mb-2 flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  Select City
                </label>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-cyan-50">
                    <SelectValue placeholder="Select a city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city.id} value={city.id}>
                        {city.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {selectedCity && (
                activeView === "table" ? (
                  <TallyTableByPosition data={city} title="City Results" />
                ) : (
                  <TallyCardsByPosition data={city} title="City Results" />
                )
              )}
            </TabsContent>

            {/* BARANGAY */}
            <TabsContent value="barangay" className="mt-6">
              <div className="mb-6">
                <label className="block text-cyan-100 text-sm font-medium mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Select Barangay
                </label>
                <Select value={selectedBarangay} onValueChange={setSelectedBarangay}>
                  <SelectTrigger className="bg-slate-700/50 border-slate-600/50 text-cyan-50">
                    <SelectValue placeholder="Select a barangay" />
                  </SelectTrigger>
                  <SelectContent>
                    {barangays.map((b) => (
                      <SelectItem key={b.id} value={b.id}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {selectedBarangay && (
                activeView === "table" ? (
                  <TallyTableByPosition data={barangay} title="Barangay Results" />
                ) : (
                  <TallyCardsByPosition data={barangay} title="Barangay Results" />
                )
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

/* ===========================
   TALLY TABLE BY POSITION COMPONENT
=========================== */
const TallyTableByPosition = ({
  data,
  title,
}: {
  data: TallyItem[];
  title: string;
}) => {
  const groupedData = data.reduce((acc, item) => {
    if (!acc[item.position]) {
      acc[item.position] = [];
    }
    acc[item.position].push(item);
    return acc;
  }, {} as Record<string, TallyItem[]>);

  // Sort each position group by votes and get total votes per position
  Object.keys(groupedData).forEach(position => {
    groupedData[position].sort((a, b) => b.votes - a.votes);
  });

  const getPositionIcon = (position: string) => {
    if (position.toLowerCase().includes("president")) return <Flag className="w-4 h-4 text-red-400" />;
    if (position.toLowerCase().includes("vice president")) return <Shield className="w-4 h-4 text-orange-400" />;
    if (position.toLowerCase().includes("senator")) return <Award className="w-4 h-4 text-purple-400" />;
    if (position.toLowerCase().includes("mayor")) return <Building className="w-4 h-4 text-emerald-400" />;
    if (position.toLowerCase().includes("barangay")) return <MapPin className="w-4 h-4 text-yellow-400" />;
    return <User2 className="w-4 h-4 text-cyan-400" />;
  };

  const getPositionColor = (position: string) => {
    if (position.toLowerCase().includes("president")) return "border-red-500/50";
    if (position.toLowerCase().includes("vice president")) return "border-orange-500/50";
    if (position.toLowerCase().includes("senator")) return "border-purple-500/50";
    if (position.toLowerCase().includes("mayor")) return "border-emerald-500/50";
    if (position.toLowerCase().includes("barangay")) return "border-yellow-500/50";
    return "border-cyan-500/50";
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-cyan-50 flex items-center gap-2">
          <Grip className="w-5 h-5 text-cyan-400" />
          {title} - Grouped by Position
        </h2>
        <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-100 border-cyan-500/30">
          <Users className="w-3 h-3 mr-1" />
          {Object.keys(groupedData).length} positions • {data.length} total candidates
        </Badge>
      </div>

      {Object.entries(groupedData).map(([position, candidates]) => {
        const positionTotalVotes = candidates.reduce((sum, item) => sum + item.votes, 0);
        
        return (
          <div key={position} className="border border-slate-600/50 rounded-lg overflow-hidden bg-slate-700/30">
            {/* Position Header */}
            <div className={clsx(
              "bg-slate-700/50 border-b px-6 py-4 flex items-center justify-between",
              getPositionColor(position)
            )}>
              <div className="flex items-center gap-3">
                {getPositionIcon(position)}
                <div>
                  <h3 className="font-bold text-lg text-cyan-50">{position}</h3>
                  <p className="text-cyan-300 text-sm">
                    {candidates.length} candidates • {positionTotalVotes.toLocaleString()} total votes
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-slate-600/50 text-cyan-100 border-slate-500/50">
                Top Candidate: {candidates[0]?.name}
              </Badge>
            </div>

            <Table>
              <TableHeader className="bg-slate-700/30">
                <TableRow>
                  <TableHead className="font-semibold text-cyan-100 w-20">Rank</TableHead>
                  <TableHead className="font-semibold text-cyan-100">Candidate</TableHead>
                  <TableHead className="font-semibold text-cyan-100 text-right w-32">Votes</TableHead>
                  <TableHead className="font-semibold text-cyan-100 text-right w-32">Percentage</TableHead>
                  <TableHead className="font-semibold text-cyan-100 w-40">Progress</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {candidates.map((item, index) => {
                  const percentage = positionTotalVotes > 0 ? ((item.votes / positionTotalVotes) * 100).toFixed(1) : "0.0";
                  
                  return (
                    <TableRow key={`${position}-${index}`} className="border-slate-600/50 hover:bg-slate-600/30 transition group">
                      <TableCell className="font-bold py-4">
                        <div className="flex items-center gap-2 text-cyan-50">
                          {index === 0 && <Trophy className="w-4 h-4 text-yellow-400" />}
                          <span className="w-6 text-center">#{index + 1}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium py-4">
                        <div className="flex items-center gap-2">
                          <User2 className="w-4 h-4 text-cyan-400" />
                          <span className="text-cyan-50">{item.name}</span>
                          {index === 0 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-bold py-4">
                        <div className="flex items-center justify-end gap-1 text-cyan-50">
                          <Vote className="w-4 h-4 text-cyan-400" />
                          {item.votes.toLocaleString()}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono py-4 text-cyan-50">{percentage}%</TableCell>
                      <TableCell className="py-4">
                        <div className="w-full bg-slate-600 rounded-full h-2">
                          <div
                            className={clsx("h-2 rounded-full transition-all duration-500", 
                              position.toLowerCase().includes("president") ? "bg-red-500" :
                              position.toLowerCase().includes("vice president") ? "bg-orange-500" :
                              position.toLowerCase().includes("senator") ? "bg-purple-500" :
                              position.toLowerCase().includes("mayor") ? "bg-emerald-500" :
                              position.toLowerCase().includes("barangay") ? "bg-yellow-500" :
                              "bg-cyan-500"
                            )}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        );
      })}
    </div>
  );
};

/* ===========================
   TALLY CARDS BY POSITION COMPONENT
=========================== */
const TallyCardsByPosition = ({
  data,
  title,
}: {
  data: TallyItem[];
  title: string;
}) => {
  const groupedData = data.reduce((acc, item) => {
    if (!acc[item.position]) {
      acc[item.position] = [];
    }
    acc[item.position].push(item);
    return acc;
  }, {} as Record<string, TallyItem[]>);

  // Sort each position group by votes
  Object.keys(groupedData).forEach(position => {
    groupedData[position].sort((a, b) => b.votes - a.votes);
  });

  const getPositionColor = (position: string) => {
    if (position.toLowerCase().includes("president")) return "border-red-500/30 bg-red-500/10";
    if (position.toLowerCase().includes("vice president")) return "border-orange-500/30 bg-orange-500/10";
    if (position.toLowerCase().includes("senator")) return "border-purple-500/30 bg-purple-500/10";
    if (position.toLowerCase().includes("mayor")) return "border-emerald-500/30 bg-emerald-500/10";
    if (position.toLowerCase().includes("barangay")) return "border-yellow-500/30 bg-yellow-500/10";
    return "border-cyan-500/30 bg-cyan-500/10";
  };

  const getPositionIcon = (position: string) => {
    if (position.toLowerCase().includes("president")) return <Flag className="w-5 h-5 text-red-400" />;
    if (position.toLowerCase().includes("vice president")) return <Shield className="w-5 h-5 text-orange-400" />;
    if (position.toLowerCase().includes("senator")) return <Award className="w-5 h-5 text-purple-400" />;
    if (position.toLowerCase().includes("mayor")) return <Building className="w-5 h-5 text-emerald-400" />;
    if (position.toLowerCase().includes("barangay")) return <MapPin className="w-5 h-5 text-yellow-400" />;
    return <User2 className="w-5 h-5 text-cyan-400" />;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-cyan-50 flex items-center gap-2">
          <Target className="w-5 h-5 text-cyan-400" />
          {title} - Grouped by Position
        </h2>
        <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-100 border-cyan-500/30">
          {Object.keys(groupedData).length} positions
        </Badge>
      </div>

      {Object.entries(groupedData).map(([position, candidates]) => {
        const positionTotalVotes = candidates.reduce((sum, item) => sum + item.votes, 0);
        
        return (
          <div key={position} className="space-y-4">
            {/* Position Header */}
            <div className="flex items-center gap-3 p-4 bg-slate-700/50 rounded-lg border border-slate-600/50">
              {getPositionIcon(position)}
              <div>
                <h3 className="font-bold text-lg text-cyan-50">{position}</h3>
                <p className="text-cyan-300 text-sm">
                  {candidates.length} candidates • {positionTotalVotes.toLocaleString()} total votes
                </p>
              </div>
            </div>

            {/* Candidates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {candidates.map((item, index) => {
                const percentage = positionTotalVotes > 0 ? ((item.votes / positionTotalVotes) * 100).toFixed(1) : "0.0";
                
                return (
                  <Card key={`${position}-${index}`} className={clsx(
                    "border-2 transition-all hover:shadow-xl hover:scale-105 backdrop-blur-md",
                    getPositionColor(position)
                  )}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="bg-slate-700/50 text-cyan-100 border-slate-600/50">
                            #{index + 1}
                          </Badge>
                          {index === 0 && <Crown className="w-4 h-4 text-yellow-400" />}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-cyan-50">{percentage}%</div>
                          <div className="text-cyan-300 text-sm flex items-center gap-1">
                            <Vote className="w-3 h-3" />
                            {item.votes.toLocaleString()} votes
                          </div>
                        </div>
                      </div>

                      <h3 className="font-semibold text-lg mb-2 text-cyan-50 flex items-center gap-2">
                        {item.name}
                        {index === 0 && <Award className="w-4 h-4 text-emerald-400" />}
                      </h3>
                      
                      <div className="flex items-center justify-between text-sm text-cyan-300 mb-3">
                        <span className="font-medium">Rank {index + 1}</span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {index === 0 ? "Leading" : "Running"}
                        </span>
                      </div>

                      <div className="w-full bg-slate-600 rounded-full h-2 mb-2">
                        <div
                          className={clsx("h-2 rounded-full transition-all duration-500", 
                            position.toLowerCase().includes("president") ? "bg-red-500" :
                            position.toLowerCase().includes("vice president") ? "bg-orange-500" :
                            position.toLowerCase().includes("senator") ? "bg-purple-500" :
                            position.toLowerCase().includes("mayor") ? "bg-emerald-500" :
                            position.toLowerCase().includes("barangay") ? "bg-yellow-500" :
                            "bg-cyan-500"
                          )}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      
                      <div className="flex justify-between text-xs text-cyan-400">
                        <span>Position rank</span>
                        <span>{index + 1} of {candidates.length}</span>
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
};

export default VoteTally;