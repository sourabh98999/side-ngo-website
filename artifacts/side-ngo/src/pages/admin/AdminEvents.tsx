import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useEvents, useCreateEvent, useDeleteEvent } from '@/hooks/use-events';
import { Plus, Trash2, Calendar as CalendarIcon, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';

export default function AdminEvents() {
  const { data: events, isLoading } = useEvents();
  const createEvent = useCreateEvent();
  const deleteEvent = useDeleteEvent();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '', date: '', location: '', description: '', youtubeUrl: '', driveImageUrl: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createEvent.mutateAsync(formData);
    setIsFormOpen(false);
    setFormData({ name: '', date: '', location: '', description: '', youtubeUrl: '', driveImageUrl: '' });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Events</h1>
        <button 
          onClick={() => setIsFormOpen(true)}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-800"
        >
          <Plus className="w-4 h-4" /> Add Event
        </button>
      </div>

      {isFormOpen && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <h2 className="text-lg font-bold mb-4">Create New Event</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium mb-1">Event Name</label>
              <input required className="w-full border rounded-md p-2" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date (YYYY-MM-DD)</label>
              <input type="date" required className="w-full border rounded-md p-2" value={formData.date} onChange={e=>setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Location</label>
              <input required className="w-full border rounded-md p-2" value={formData.location} onChange={e=>setFormData({...formData, location: e.target.value})} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea required rows={3} className="w-full border rounded-md p-2" value={formData.description} onChange={e=>setFormData({...formData, description: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">YouTube URL (optional)</label>
              <input type="url" className="w-full border rounded-md p-2" value={formData.youtubeUrl} onChange={e=>setFormData({...formData, youtubeUrl: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Drive Image URL (optional)</label>
              <input type="url" className="w-full border rounded-md p-2" value={formData.driveImageUrl} onChange={e=>setFormData({...formData, driveImageUrl: e.target.value})} />
            </div>
            <div className="col-span-2 flex justify-end gap-2 mt-2">
              <button type="button" onClick={()=>setIsFormOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
              <button type="submit" disabled={createEvent.isPending} className="px-4 py-2 bg-primary text-white rounded-md">Save Event</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 font-medium text-gray-500">Date</th>
              <th className="p-4 font-medium text-gray-500">Name</th>
              <th className="p-4 font-medium text-gray-500">Location</th>
              <th className="p-4 font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {isLoading ? <tr><td colSpan={4} className="p-4 text-center">Loading...</td></tr> : 
             events?.map(event => (
              <tr key={event.id} className="hover:bg-gray-50">
                <td className="p-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CalendarIcon className="w-4 h-4" /> {format(new Date(event.date), 'MMM dd, yyyy')}
                  </div>
                </td>
                <td className="p-4 font-medium">{event.name}</td>
                <td className="p-4 text-sm text-gray-600">{event.location}</td>
                <td className="p-4 text-right space-x-2">
                  <button onClick={() => window.open(`/events`, '_blank')} className="p-2 text-gray-400 hover:text-blue-500">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button onClick={() => {if(confirm('Delete event?')) deleteEvent.mutateAsync(event.id)}} className="p-2 text-gray-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
