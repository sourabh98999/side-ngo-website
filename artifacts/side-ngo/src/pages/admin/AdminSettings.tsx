import React, { useEffect } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useSettings, useUpdateSettings } from '@/hooks/use-settings';
import { useForm } from 'react-hook-form';

type SettingsForm = {
  facebook_url: string;
  instagram_url: string;
  youtube_url: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
};

export default function AdminSettings() {
  const { data: settings, isLoading } = useSettings();
  const updateSettings = useUpdateSettings();

  const { register, handleSubmit, reset, formState: { isDirty, isSubmitting } } = useForm<SettingsForm>({
    defaultValues: {
      facebook_url: '',
      instagram_url: '',
      youtube_url: '',
      contact_email: '',
      contact_phone: '',
      contact_address: '',
    },
  });

  useEffect(() => {
    if (settings) {
      reset({
        facebook_url: settings.facebook_url || '',
        instagram_url: settings.instagram_url || '',
        youtube_url: settings.youtube_url || '',
        contact_email: settings.contact_email || '',
        contact_phone: settings.contact_phone || '',
        contact_address: settings.contact_address || '',
      });
    }
  }, [settings, reset]);

  const onSubmit = async (data: SettingsForm) => {
    await updateSettings.mutateAsync(data);
    reset(data);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="text-gray-500 py-12 text-center">Loading settings...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Website Settings</h1>
        <p className="text-gray-500 mt-1">Manage social media links and contact information shown on the website.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
        {/* Social Links */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-5">Social Media Links</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
              <input
                {...register('facebook_url')}
                type="url"
                placeholder="https://facebook.com/your-page"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
              <input
                {...register('instagram_url')}
                type="url"
                placeholder="https://instagram.com/your-handle"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL</label>
              <input
                {...register('youtube_url')}
                type="url"
                placeholder="https://youtube.com/@your-channel"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-5">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                {...register('contact_email')}
                type="email"
                placeholder="info@sidehomes.org"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                {...register('contact_phone')}
                type="text"
                placeholder="+91 XXXXX XXXXX"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                {...register('contact_address')}
                rows={3}
                placeholder="New Delhi, India"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent resize-none"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={!isDirty || isSubmitting}
            className="px-8 py-3 rounded-lg bg-pink-500 text-white font-semibold hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
          {updateSettings.isSuccess && !isDirty && (
            <span className="text-green-600 text-sm font-medium">✓ Saved successfully</span>
          )}
        </div>
      </form>
    </AdminLayout>
  );
}
