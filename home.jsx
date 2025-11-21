import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, Navigation, AlertTriangle, ShieldAlert, MessageCircle, Ticket, Gamepad2 } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  useEffect(() => {
    const baseTitle = "Kolkata Transit";
    if (currentPageName) {
      document.title = `${baseTitle} - ${currentPageName}`;
    } else {
      document.title = baseTitle;
    }
  }, [currentPageName]);
  
  const navItems = [
    { name: "Home", icon: Home, path: createPageUrl("Home") },
    { name: "Track", icon: Navigation, path: createPageUrl("Track") },
    { name: "SmartPass", icon: Ticket, path: createPageUrl("SmartPass") },
    { name: "Report", icon: AlertTriangle, path: createPageUrl("Report") },
    { name: "SOS", icon: ShieldAlert, path: createPageUrl("SOS") },
    { name: "Chat", icon: MessageCircle, path: createPageUrl("Chat") },
    { name: "Games", icon: Gamepad2, path: createPageUrl("Games") }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <style>{`
        :root {
          --primary-navy: #0A1628;
          --primary-blue: #1E3A5F;
          --accent-yellow: #FFB800;
          --accent-yellow-light: #FFC933;
          --glass-bg: rgba(255, 255, 255, 0.05);
          --glass-border: rgba(255, 255, 255, 0.1);
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(255, 184, 0, 0.5); }
          50% { box-shadow: 0 0 40px rgba(255, 184, 0, 0.8); }
        }
        
        .glass-card {
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--glass-border);
        }
        
        .nav-active {
          color: var(--accent-yellow);
          position: relative;
        }
        
        .nav-active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          transform: translateX(-50%);
          width: 24px;
          height: 3px;
          background: var(--accent-yellow);
          border-radius: 2px 2px 0 0;
        }
      `}</style>
      
      {/* Main Content Area */}
      <main className="pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-2">
          <div className="grid grid-cols-4 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex flex-col items-center justify-center gap-1 py-2 transition-all duration-300 ${
                    isActive 
                      ? "nav-active scale-110" 
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-xs font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}