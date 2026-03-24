import React, { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useSettings, useUpdateSettings } from '@/hooks/use-settings';
import { useForm } from 'react-hook-form';
import { Bell, CheckCircle, Globe, Mail, Phone } from 'lucide-react';

type SettingsForm = {
  facebook_url: string;
  instagram_url: string;
  youtube_url: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
};

function SectionCard({ icon: Icon, title, description, color, children }: {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className={`px-6 py-4 border-b border-gray-100 flex items-center gap-3 ${color}`}>
        <Icon className="w-5 h-5" />
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="text-xs opacity-75 mt-0.5">{description}</p>
        </div>
      </div>
      <div className="p-6 space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  );
}

const inputClass = "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent";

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
        <p className="text-gray-500 mt-1">Manage contact info and social links for the website.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">

        {/* Email Notifications — Info Only */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3 bg-gradient-to-r from-pink-50 to-purple-50 text-pink-700">
            <Bell className="w-5 h-5" />
            <div>
              <h2 className="text-base font-semibold">Notification Settings</h2>
              <p className="text-xs opacity-75 mt-0.5">Where order and volunteer notifications are delivered</p>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-4">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-800">Notifications are active</p>
                <p className="text-sm text-green-700 mt-1">
                  All order and volunteer notifications are automatically sent to:
                </p>
                <p className="mt-2 font-mono text-sm font-bold text-green-900 bg-green-100 px-3 py-1.5 rounded-lg inline-block">
                  sidevinayabhawan@gmail.com
                </p>
                <p className="text-xs text-green-600 mt-2">
                  Sent via <span className="font-medium">side.ngo.official@gmail.com</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <SectionCard
          icon={Globe}
          title="Social Media Links"
          description="Links shown in the website footer"
          color="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700"
        >
          <Field label="Facebook URL">
            <input
              {...register('facebook_url')}
              type="url"
              placeholder="https://facebook.com/your-page"
              className={inputClass}
            />
          </Field>
          <Field label="Instagram URL">
            <input
              {...register('instagram_url')}
              type="url"
              placeholder="https://instagram.com/your-handle"
              className={inputClass}
            />
          </Field>
          <Field label="YouTube URL">
            <input
              {...register('youtube_url')}
              type="url"
              placeholder="https://youtube.com/@your-channel"
              className={inputClass}
            />
          </Field>
        </SectionCard>

        {/* Contact Info */}
        <SectionCard
          icon={Phone}
          title="Contact Information"
          description="Shown in the footer and Contact / Join Us pages"
          color="bg-gradient-to-r from-green-50 to-teal-50 text-teal-700"
        >
          <Field label="Contact Email">
            <input
              {...register('contact_email')}
              type="email"
              placeholder="sidevinayabhawan@gmail.com"
              className={inputClass}
            />
          </Field>
          <Field label="Phone Number">
            <input
              {...register('contact_phone')}
              type="text"
              placeholder="011-29957270 | +91 7042136250"
              className={inputClass}
            />
          </Field>
          <Field label="Address">
            <textarea
              {...register('contact_address')}
              rows={3}
              placeholder="19/564 DDA Flats, Vinaya Bhawan, Madangir, New Delhi 110062"
              className={`${inputClass} resize-none`}
            />
          </Field>
        </SectionCard>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={!isDirty || isSubmitting}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isSubmitting ? 'Saving...' : 'Save All Settings'}
          </button>
          {updateSettings.isSuccess && !isDirty && (
            <span className="text-green-600 text-sm font-medium flex items-center gap-1">
              <span>✓</span> Saved successfully
            </span>
          )}
        </div>
      </form>
    </AdminLayout>
  );
}
