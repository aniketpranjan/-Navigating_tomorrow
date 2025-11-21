import React, { useState, useRef, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageCircle, Send, Mic, Loader2, Sparkles, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import MessageBubble from "../components/chat/MessageBubble";
import QuickActions from "../components/chat/QuickActions";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const queryClient = useQueryClient();

  const { data: messages } = useQuery({
    queryKey: ['chat-messages'],
    queryFn: async () => {
      const user = await base44.auth.me();
      return base44.entities.ChatMessage.filter({ created_by: user.email }, 'created_date');
    },
    initialData: [],
  });

  const createMessageMutation = useMutation({
    mutationFn: (messageData) => base44.entities.ChatMessage.create(messageData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat-messages'] });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text = message) => {
    if (!text.trim()) return;

    const userMessage = {
      message: text,
      sender: 'user',
      category: 'general',
      language: 'english'
    };

    await createMessageMutation.mutateAsync(userMessage);
    setMessage("");
    setIsTyping(true);

    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are Navi, a helpful AI assistant for the Navigating Tomorrow app in Kolkata, India. 
        You help with: transport routes, emergency guidance, weather updates, city information, and civic help.
        User message: "${text}"
        Respond in a friendly, concise manner (2-3 sentences max). If asked about routes, mention using NaVIC GPS.
        If it's an emergency, guide them to use the SOS feature.`,
        add_context_from_internet: false
      });

      const naviMessage = {
        message: response,
        sender: 'navi',
        category: 'general',
        language: 'english'
      };

      await createMessageMutation.mutateAsync(naviMessage);
    } catch (error) {
      const errorMessage = {
        message: "I'm having trouble connecting right now. Please try again.",
        sender: 'navi',
        category: 'general'
      };
      await createMessageMutation.mutateAsync(errorMessage);
    }

    setIsTyping(false);
  };

  const handleQuickAction = (actionText) => {
    handleSendMessage(actionText);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="glass-card border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                  Navi Assistant
                </h1>
                <p className="text-xs text-gray-400">Always here to help • 24/7</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-green-400/20 text-green-400 border-green-400/30">
                <Globe className="w-3 h-3 mr-1" />
                Online
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area - Increased bottom padding */}
      <div className="flex-1 overflow-y-auto pb-52">
        <div className="max-w-screen-xl mx-auto px-4 py-6">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Hello! I'm Navi 👋</h2>
              <p className="text-gray-400 mb-6">Your smart assistant for transport, safety, and city info</p>
              <QuickActions onAction={handleQuickAction} />
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-4">
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
                {isTyping && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <Card className="glass-card border-white/10 p-4 max-w-xs">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </Card>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </div>

      {/* Input Area - Increased padding for bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 pb-28 pt-4 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent z-40">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex gap-3">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask Navi anything..."
              className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-12"
              disabled={isTyping}
            />
            <Button
              onClick={() => handleSendMessage()}
              disabled={!message.trim() || isTyping}
              className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-6"
              size="lg"
            >
              {isTyping ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}