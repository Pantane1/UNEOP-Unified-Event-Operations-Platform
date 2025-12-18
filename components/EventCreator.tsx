
import React, { useState } from 'react';
import { Sparkles, Loader2, Save, Calendar, MapPin, Tag, Palette } from 'lucide-react';
import { generateEventContent } from '../services/geminiService';

const EventCreator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [eventData, setEventData] = useState<any>(null);

  const handleAISuggest = async () => {
    if (!topic) return;
    setLoading(true);
    const data = await generateEventContent(topic);
    if (data) setEventData(data);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Create New Event</h2>
          <p className="text-slate-500">Define your event details or use AI to get started faster.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-medium shadow-lg hover:shadow-indigo-200">
          <Save className="w-4 h-4" />
          Publish Event
        </button>
      </div>

      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-2xl shadow-xl text-white">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6" />
          <h3 className="text-xl font-bold">Smart Event Planner</h3>
        </div>
        <p className="mb-6 opacity-90">What kind of event are you thinking of? Tell us the core topic and we'll generate the structure for you.</p>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="e.g., Sustainability Tech Expo, Regional Developer Meetup" 
            className="flex-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 backdrop-blur-md placeholder-white/60 outline-none focus:ring-2 focus:ring-white/50 text-white"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <button 
            onClick={handleAISuggest}
            disabled={loading}
            className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-slate-50 transition-colors flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            Generate
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              General Information
            </h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Event Title</label>
                <input 
                  type="text" 
                  value={eventData?.title || ''} 
                  onChange={(e) => setEventData({...eventData, title: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="The Amazing Tech Expo"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
                <textarea 
                  rows={4} 
                  value={eventData?.description || ''}
                  onChange={(e) => setEventData({...eventData, description: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="Tell people why they should attend..."
                />
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-500" />
              Venue & Timing
            </h4>
            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Location</label>
                <input type="text" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="City or Online URL" />
              </div>
               <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Date</label>
                <input type="date" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
            </div>
          </section>

          {eventData?.sessions && (
            <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="text-lg font-bold">Suggested Sessions</h4>
              <div className="space-y-3">
                {eventData.sessions.map((session: any, i: number) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="font-bold text-slate-900">{session.title}</p>
                    <p className="text-sm text-slate-500">Speaker Role: {session.speakerRole}</p>
                    <p className="text-xs text-indigo-600 mt-1 uppercase font-semibold">{session.topic}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <Palette className="w-5 h-5 text-emerald-500" />
              Branding
            </h4>
            <div className="w-full h-32 bg-slate-100 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-slate-300">
              <Palette className="w-8 h-8 text-slate-400 mb-2" />
              <p className="text-xs text-slate-500">Upload Banner Image</p>
            </div>
            <div className="flex gap-2">
              {['#6366f1', '#10b981', '#f43f5e', '#f59e0b'].map(color => (
                <div key={color} className="w-8 h-8 rounded-full cursor-pointer" style={{backgroundColor: color}} />
              ))}
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <Tag className="w-5 h-5 text-amber-500" />
              Categorization
            </h4>
            <select className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none">
              <option>Technology</option>
              <option>Business</option>
              <option>Education</option>
              <option>Entertainment</option>
            </select>
          </section>
        </div>
      </div>
    </div>
  );
};

export default EventCreator;
