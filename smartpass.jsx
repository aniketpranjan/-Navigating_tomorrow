import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Ticket, QrCode, CreditCard, Calendar, CheckCircle, Clock, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import ActivePass from "../components/smartpass/ActivePass";
import PurchasePass from "../components/smartpass/PurchasePass";
import PassHistory from "../components/smartpass/PassHistory";

export default function SmartPass() {
  const [activeTab, setActiveTab] = useState("mypass");
  const queryClient = useQueryClient();

  const { data: user } = useQuery({
    queryKey: ['current-user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: passes } = useQuery({
    queryKey: ['bus-passes'],
    queryFn: async () => {
      const currentUser = await base44.auth.me();
      return base44.entities.BusPass.filter({ created_by: currentUser.email }, '-created_date');
    },
    initialData: [],
  });

  const createPassMutation = useMutation({
    mutationFn: (passData) => base44.entities.BusPass.create(passData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bus-passes'] });
      setActiveTab("mypass");
    },
  });

  const activePass = passes.find(p => p.status === 'active' && new Date(p.valid_until) >= new Date());
  const passHistory = passes.filter(p => p.status === 'expired' || new Date(p.valid_until) < new Date());

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="glass-card border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Ticket className="w-7 h-7 text-yellow-400" />
                Digital Smart Pass
              </h1>
              <p className="text-sm text-gray-400 mt-1">QR-based contactless travel solution</p>
            </div>
            <Badge className="bg-green-400/20 text-green-400 border-green-400/30 px-3 py-1">
              <QrCode className="w-3 h-3 mr-1" />
              NaVIC Verified
            </Badge>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-white/10 grid grid-cols-3">
              <TabsTrigger value="mypass" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
                My Pass
              </TabsTrigger>
              <TabsTrigger value="purchase" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
                Buy Pass
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
                History
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-4 py-6 space-y-6">
        {/* Features Info */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-400/20 rounded-full flex items-center justify-center">
                <QrCode className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-white font-medium">Scan & Go</p>
                <p className="text-xs text-gray-400">Contactless boarding</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-400/20 rounded-full flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-white font-medium">Integrated Payment</p>
                <p className="text-xs text-gray-400">UPI, Card, Metro</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card border-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-400/20 rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-white font-medium">Auto-Renew</p>
                <p className="text-xs text-gray-400">Never miss a day</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tab Content */}
        {activeTab === "mypass" && (
          <ActivePass pass={activePass} user={user} />
        )}

        {activeTab === "purchase" && (
          <PurchasePass onPurchase={createPassMutation.mutate} />
        )}

        {activeTab === "history" && (
          <PassHistory passes={passHistory} />
        )}

        {/* Info Card */}
        <Card className="glass-card border-white/10 p-4 bg-blue-500/10 border-blue-400/30">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 bg-blue-400/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-blue-400 text-xs">ℹ</span>
            </div>
            <div>
              <p className="text-white font-medium mb-1">Future-Ready Transportation</p>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Show QR code at conductor's terminal for contactless boarding</li>
                <li>• Link with your metro card for seamless city-wide travel</li>
                <li>• Auto-renew feature ensures uninterrupted service</li>
                <li>• All passes are verified with ISRO NaVIC system</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}