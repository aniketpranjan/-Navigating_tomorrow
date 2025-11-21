import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Camera, MapPin, Send, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import ReportForm from "../components/report/ReportForm";
import ReportList from "../components/report/ReportList";

export default function Report() {
  const [activeTab, setActiveTab] = useState("new");
  const queryClient = useQueryClient();

  const { data: myReports, isLoading } = useQuery({
    queryKey: ['my-reports'],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.Report.filter({ created_by: user.email }, '-created_date');
    },
    initialData: [],
  });

  const createReportMutation = useMutation({
    mutationFn: (reportData) => base44.entities.Report.create(reportData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-reports'] });
      setActiveTab("history");
    },
  });

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="glass-card border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-7 h-7 text-orange-400" />
                Report Issues
              </h1>
              <p className="text-sm text-gray-400 mt-1">Help improve Kolkata's infrastructure & safety</p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-white/10">
              <TabsTrigger value="new" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
                New Report
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-slate-900">
                My Reports ({myReports.length})
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {activeTab === "new" ? (
          <>
            {/* Info Cards */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="glass-card border-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-400/20 rounded-full flex items-center justify-center">
                    <Camera className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">Take Photo</p>
                    <p className="text-xs text-gray-400">Visual evidence helps</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-400/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">Mark Location</p>
                    <p className="text-xs text-gray-400">Auto-detected via GPS</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-white/10 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-400/20 rounded-full flex items-center justify-center">
                    <Send className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">Auto-Forward</p>
                    <p className="text-xs text-gray-400">Sent to authorities</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Report Form */}
            <ReportForm onSubmit={createReportMutation.mutate} />
          </>
        ) : (
          <ReportList reports={myReports} isLoading={isLoading} />
        )}
      </div>
    </div>
  );
}