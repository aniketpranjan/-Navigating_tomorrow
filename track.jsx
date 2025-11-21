import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Search, Bus, Clock, Users, MapPin, Navigation as NavIcon, TrendingUp, Snowflake, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import BusCard from "../components/track/BusCard";
import RouteSearch from "../components/track/RouteSearch";
import BusScheduleModal from "../components/track/BusScheduleModal";

export default function Track() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showRouteSearch, setShowRouteSearch] = useState(false);
  const [busTypeFilter, setBusTypeFilter] = useState("all");
  const [selectedBus, setSelectedBus] = useState(null);

  const { data: buses, isLoading } = useQuery({
    queryKey: ['buses'],
    queryFn: () => base44.entities.BusRoute.list(),
    initialData: [],
  });

  const filteredBuses = buses
    .filter(bus => 
      bus.route_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.destination?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bus.next_stop?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(bus => {
      if (busTypeFilter === "all") return true;
      return bus.bus_type === busTypeFilter;
    })
    .sort((a, b) => a.eta_minutes - b.eta_minutes);

  const acBuses = buses.filter(b => b.bus_type === 'AC');
  const nonAcBuses = buses.filter(b => b.bus_type === 'Non-AC');

  const handleBusClick = (bus) => {
    setSelectedBus(bus);
  };

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="glass-card border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Bus className="w-7 h-7 text-yellow-400" />
                Live Tracking
              </h1>
              <p className="text-sm text-gray-400 mt-1">Real-time bus & transport tracking</p>
            </div>
            <Button
              onClick={() => setShowRouteSearch(!showRouteSearch)}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold"
            >
              <NavIcon className="w-4 h-4 mr-2" />
              Plan Route
            </Button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by route, destination, or stop..."
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-12"
            />
          </div>

          {/* Bus Type Filter */}
          <Tabs value={busTypeFilter} onValueChange={setBusTypeFilter}>
            <TabsList className="bg-white/10 w-full grid grid-cols-3">
              <TabsTrigger value="all" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
                All Buses
              </TabsTrigger>
              <TabsTrigger value="AC" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-slate-900">
                <Snowflake className="w-4 h-4 mr-1" />
                AC Only
              </TabsTrigger>
              <TabsTrigger value="Non-AC" className="data-[state=active]:bg-orange-400 data-[state=active]:text-slate-900">
                <Zap className="w-4 h-4 mr-1" />
                Non-AC
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Route Search Modal */}
      {showRouteSearch && (
        <RouteSearch onClose={() => setShowRouteSearch(false)} />
      )}

      {/* Bus Schedule Modal */}
      {selectedBus && (
        <BusScheduleModal 
          bus={selectedBus}
          upcomingBuses={buses}
          onClose={() => setSelectedBus(null)}
        />
      )}

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-400/20 rounded-full flex items-center justify-center">
                <Bus className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{buses.length}</p>
                <p className="text-xs text-gray-400">Total Buses</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-400/20 rounded-full flex items-center justify-center">
                <Snowflake className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{acBuses.length}</p>
                <p className="text-xs text-gray-400">AC Buses</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-400/20 rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{nonAcBuses.length}</p>
                <p className="text-xs text-gray-400">Non-AC</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-400/20 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {buses.filter(b => b.status === 'on_time').length}
                </p>
                <p className="text-xs text-gray-400">On Time</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-400/20 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {buses.filter(b => b.occupancy !== 'full').length}
                </p>
                <p className="text-xs text-gray-400">Available</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Next Arriving Buses */}
        {busTypeFilter === "all" && (
          <Card className="glass-card border-yellow-400/30 p-5 bg-gradient-to-r from-yellow-400/5 to-transparent">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-yellow-400" />
              <h2 className="text-lg font-semibold text-white">Next Arriving Buses</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-3">
              {buses
                .sort((a, b) => a.eta_minutes - b.eta_minutes)
                .slice(0, 3)
                .map((bus) => (
                  <div 
                    key={bus.id} 
                    className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-yellow-400/30 transition-all cursor-pointer"
                    onClick={() => handleBusClick(bus)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-white">{bus.route_number}</span>
                        <Badge className={bus.bus_type === 'AC' ? 'bg-cyan-400/20 text-cyan-400 border-cyan-400/30 text-xs' : 'bg-orange-400/20 text-orange-400 border-orange-400/30 text-xs'}>
                          {bus.bus_type}
                        </Badge>
                      </div>
                      <span className="text-xl font-bold text-yellow-400">{bus.eta_minutes}m</span>
                    </div>
                    <p className="text-sm text-gray-400 truncate">→ {bus.destination}</p>
                  </div>
                ))}
            </div>
          </Card>
        )}

        {/* Bus List */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            {searchQuery ? `Search Results (${filteredBuses.length})` : 
             busTypeFilter === "all" ? 'All Buses' : 
             busTypeFilter === "AC" ? `AC Buses (${filteredBuses.length})` : 
             `Non-AC Buses (${filteredBuses.length})`}
          </h2>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-400 mt-4">Loading buses...</p>
            </div>
          ) : filteredBuses.length === 0 ? (
            <Card className="glass-card border-white/10 p-12 text-center">
              <Bus className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">
                {searchQuery ? 'No buses found matching your search' : 'No buses available'}
              </p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredBuses.map((bus) => (
                <BusCard key={bus.id} bus={bus} onClick={handleBusClick} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}