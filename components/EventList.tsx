
import React from 'react';
import { 
  MoreVertical, 
  MapPin, 
  Calendar, 
  Users, 
  Ticket,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { MOCK_EVENTS } from '../constants';
import { EventStatus } from '../types';

const StatusBadge: React.FC<{ status: EventStatus }> = ({ status }) => {
  const styles = {
    [EventStatus.PUBLISHED]: 'bg-emerald-100 text-emerald-700',
    [EventStatus.DRAFT]: 'bg-slate-100 text-slate-600',
    [EventStatus.ARCHIVED]: 'bg-amber-100 text-amber-700',
    [EventStatus.CANCELLED]: 'bg-rose-100 text-rose-700',
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${styles[status]}`}>
      {status}
    </span>
  );
};

const EventList: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Manage Events</h2>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Search events..." 
            className="px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {MOCK_EVENTS.map((event) => (
          <div key={event.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-6">
            <img 
              src={event.banner} 
              alt={event.title} 
              className="w-32 h-24 rounded-xl object-cover"
            />
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <StatusBadge status={event.status} />
                <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{event.category}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{event.title}</h3>
              <div className="flex items-center gap-4 mt-2 text-slate-500 text-sm">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {new Date(event.date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {event.location}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8 px-6 border-x border-slate-100">
               <div className="text-center">
                  <p className="text-sm text-slate-500">Revenue</p>
                  <p className="text-lg font-bold text-slate-900">${event.revenue.toLocaleString()}</p>
               </div>
               <div className="text-center">
                  <p className="text-sm text-slate-500">Attendees</p>
                  <p className="text-lg font-bold text-slate-900">{event.totalAttendees}</p>
               </div>
            </div>

            <div className="flex items-center gap-2">
               <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                  <ExternalLink className="w-5 h-5" />
               </button>
               <button className="px-4 py-2 bg-slate-50 text-slate-700 font-semibold rounded-lg hover:bg-slate-100 flex items-center gap-2 group">
                  Details
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </button>
               <button className="p-2 text-slate-400 hover:text-slate-900">
                  <MoreVertical className="w-5 h-5" />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventList;
