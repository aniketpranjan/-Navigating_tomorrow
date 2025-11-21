import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { ShieldAlert, Hospital, Phone, Navigation, MapPin, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import EmergencyButton from "../components/sos/EmergencyButton";
import HospitalList from "../components/sos/HospitalList";
import PoliceAlert from "../components/sos/PoliceAlert";
import SafetyMode from "../components/sos/SafetyMode";

export default function SOS() {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [alertActive, setAlertActive] = useState(false);

  const { data: emergencyContacts } = useQuery({
    queryKey: ['emergency-contacts'],
    queryFn: () => base44.entities.EmergencyContact.list(),
    initialData: [],
  });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        }
      );
    }
  }, []);

  const hospitals = emergencyContacts.filter(c => c.type === 'hospital');
  const policeStations = emergencyContacts.filter(c => c.type === 'police');

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="glass-card border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-7 h-7 text-red-400" />
                Emergency Hub
              </h1>
              <p className="text-sm text-gray-400 mt-1">Quick access to help & safety</p>
            </div>
            <Badge className="bg-green-400/20 text-green-400 border-green-400/30 px-3 py-1">
              <MapPin className="w-3 h-3 mr-1" />
              Location Active
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-4 py-6 space-y-6">
        {/* Emergency Button */}
        <EmergencyButton 
          currentLocation={currentLocation}
          alertActive={alertActive}
          setAlertActive={setAlertActive}
        />

        {/* Quick Contacts */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="glass-card border-white/10 p-4 hover:border-red-400/30 transition-all cursor-pointer">
            <a href="tel:102" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-400/20 rounded-full flex items-center justify-center">
                <Hospital className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <p className="text-white font-semibold">Emergency Ambulance</p>
                <p className="text-gray-400 text-sm">Call 102</p>
              </div>
            </a>
          </Card>

          <Card className="glass-card border-white/10 p-4 hover:border-blue-400/30 transition-all cursor-pointer">
            <a href="tel:100" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-400/20 rounded-full flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-white font-semibold">Police Emergency</p>
                <p className="text-gray-400 text-sm">Call 100</p>
              </div>
            </a>
          </Card>

          <Card className="glass-card border-white/10 p-4 hover:border-orange-400/30 transition-all cursor-pointer">
            <a href="tel:101" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-400/20 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <p className="text-white font-semibold">Fire Service</p>
                <p className="text-gray-400 text-sm">Call 101</p>
              </div>
            </a>
          </Card>
        </div>

        {/* Safety Mode */}
        <SafetyMode currentLocation={currentLocation} />

        {/* Nearby Hospitals */}
        <HospitalList hospitals={hospitals} currentLocation={currentLocation} />

        {/* Police Alert System */}
        <PoliceAlert policeStations={policeStations} currentLocation={currentLocation} />

        {/* Information Card */}
        <Card className="glass-card border-white/10 p-4 bg-blue-500/10 border-blue-400/30">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-white font-medium mb-1">Emergency Tips</p>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Stay calm and share your location</li>
                <li>• In case of medical emergency, call 102 immediately</li>
                <li>• For police help, use the SOS button above</li>
                <li>• Women's Safety Mode shares live location with trusted contacts</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}