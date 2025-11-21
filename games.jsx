import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Gamepad2, Zap, Brain, Trophy, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import MemoryGame from "../components/games/MemoryGame";
import SnakeGame from "../components/games/SnakeGame";
import KolkataQuiz from "../components/games/KolkataQuiz";
import ReactionGame from "../components/games/ReactionGame";

export default function Games() {
  const [selectedGame, setSelectedGame] = useState(null);

  const games = [
    {
      id: "memory",
      name: "Memory Match",
      icon: Brain,
      color: "from-purple-500 to-pink-500",
      description: "Match the Kolkata landmarks",
      difficulty: "Easy",
      component: MemoryGame
    },
    {
      id: "snake",
      name: "Bus Snake",
      icon: Gamepad2,
      color: "from-green-500 to-emerald-500",
      description: "Classic snake game",
      difficulty: "Medium",
      component: SnakeGame
    },
    {
      id: "quiz",
      name: "Kolkata Quiz",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
      description: "Test your city knowledge",
      difficulty: "Easy",
      component: KolkataQuiz
    },
    {
      id: "reaction",
      name: "Quick Tap",
      icon: Zap,
      color: "from-blue-500 to-cyan-500",
      description: "Test your reflexes",
      difficulty: "Hard",
      component: ReactionGame
    }
  ];

  const selectedGameData = games.find(g => g.id === selectedGame);

  return (
    <div className="min-h-screen pb-6">
      {/* Header */}
      <div className="glass-card border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Gamepad2 className="w-7 h-7 text-yellow-400" />
                Time Pass Games
              </h1>
              <p className="text-sm text-gray-400 mt-1">Fun games while you wait for your bus</p>
            </div>
            <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
              <Clock className="w-3 h-3 mr-1" />
              Quick Play
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {!selectedGame ? (
          <>
            {/* Game Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {games.map((game) => {
                const Icon = game.icon;
                return (
                  <Card
                    key={game.id}
                    onClick={() => setSelectedGame(game.id)}
                    className="glass-card border-white/10 p-6 hover:border-yellow-400/30 transition-all cursor-pointer group"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{game.name}</h3>
                    <p className="text-gray-400 text-sm mb-4">{game.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-gray-400 border-white/20">
                        {game.difficulty}
                      </Badge>
                      <span className="text-yellow-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                        Play Now →
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Info Card */}
            <Card className="glass-card border-white/10 p-6 mt-6 bg-blue-500/5 border-blue-400/20">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-400/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Gamepad2 className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Quick Games for Your Commute</h3>
                  <p className="text-gray-400 text-sm">
                    Pass time while waiting for your bus with these fun mini-games. 
                    All games work offline and are designed for quick play sessions.
                  </p>
                </div>
              </div>
            </Card>
          </>
        ) : (
          <div>
            <button
              onClick={() => setSelectedGame(null)}
              className="mb-6 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              ← Back to Games
            </button>
            {selectedGameData && <selectedGameData.component />}
          </div>
        )}
      </div>
    </div>
  );
}