import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from '@/components/Layout';
import { useEvents } from '@/hooks/use-events';
import { format } from 'date-fns';
import { Calendar, MapPin, Image as ImageIcon, X, ChevronLeft, ChevronRight, Play, Images } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function getYoutubeId(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

interface EventModalProps {
  event: any;
  onClose: () => void;
}

function EventModal({ event, onClose }: EventModalProps) {
  const images = event.driveImageUrl
    ? event.driveImageUrl.split(',').map((u: string) => u.trim()).filter(Boolean)
    : [];
  const ytId = event.youtubeUrl ? getYoutubeId(event.youtubeUrl) : null;
  const totalMedia = (ytId ? 1 : 0) + images.length;

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const prev = useCallback(() => {
    setLightboxIdx(i => (i === null ? null : i === 0 ? images.length - 1 : i - 1));
  }, [images.length]);

  const next = useCallback(() => {
    setLightboxIdx(i => (i === null ? null : i === images.length - 1 ? 0 : i + 1));
  }, [images.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (lightboxIdx !== null) {
        if (e.key === 'ArrowLeft') prev();
        else if (e.key === 'ArrowRight') next();
        else if (e.key === 'Escape') setLightboxIdx(null);
      } else if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, prev, next, onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <>
      {/* Event Detail Modal */}
      <AnimatePresence>
        {lightboxIdx === null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl my-8 overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative bg-gradient-to-br from-pink-50 to-purple-50 p-6 border-b border-gray-100">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-gray-500 hover:text-gray-800 transition-colors shadow"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-start gap-4">
                  <div className="bg-white shadow px-4 py-2 rounded-xl text-center shrink-0">
                    <div className="text-xs text-pink-500 uppercase font-bold">{format(new Date(event.date), 'MMM')}</div>
                    <div className="text-2xl font-bold text-gray-800 leading-none">{format(new Date(event.date), 'dd')}</div>
                    <div className="text-xs text-gray-400">{format(new Date(event.date), 'yyyy')}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{event.name}</h2>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                      <span>{event.location}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-sm">{event.description}</p>
                  </div>
                </div>
              </div>

              {/* Media */}
              {totalMedia > 0 && (
                <div className="p-6 space-y-5">
                  {/* YouTube Video */}
                  {ytId && (
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                        <Play className="w-4 h-4 text-red-500" />
                        Event Video
                      </div>
                      <div className="aspect-video rounded-2xl overflow-hidden bg-black">
                        <iframe
                          className="w-full h-full"
                          src={`https://www.youtube.com/embed/${ytId}`}
                          title={event.name}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}

                  {/* Photo Gallery Grid */}
                  {images.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                        <Images className="w-4 h-4 text-pink-500" />
                        Photos ({images.length})
                      </div>
                      <div className={`grid gap-2 ${
                        images.length === 1 ? 'grid-cols-1' :
                        images.length === 2 ? 'grid-cols-2' :
                        images.length === 3 ? 'grid-cols-3' :
                        'grid-cols-2 sm:grid-cols-3'
                      }`}>
                        {images.map((url: string, i: number) => (
                          <div
                            key={i}
                            className={`relative group cursor-pointer rounded-xl overflow-hidden bg-gray-100 ${
                              images.length === 1 ? 'aspect-video' : 'aspect-square'
                            }`}
                            onClick={() => setLightboxIdx(i)}
                          >
                            <img
                              src={url}
                              alt={`${event.name} photo ${i + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={e => { e.currentTarget.parentElement!.style.display = 'none'; }}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="bg-white/90 rounded-full p-2">
                                  <ImageIcon className="w-5 h-5 text-gray-700" />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-400 mt-2 text-center">Click any photo to view full size</p>
                    </div>
                  )}
                </div>
              )}

              {totalMedia === 0 && (
                <div className="p-8 text-center text-gray-300">
                  <ImageIcon className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">No media for this event</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95"
            onClick={() => setLightboxIdx(null)}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              onClick={() => setLightboxIdx(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/70 text-sm font-medium bg-black/40 px-3 py-1 rounded-full">
              {(lightboxIdx ?? 0) + 1} / {images.length}
            </div>

            {/* Prev */}
            {images.length > 1 && (
              <button
                className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-10"
                onClick={e => { e.stopPropagation(); prev(); }}
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
            )}

            {/* Image */}
            <motion.img
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              src={images[lightboxIdx ?? 0]}
              alt={`${event.name} photo ${(lightboxIdx ?? 0) + 1}`}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
              onClick={e => e.stopPropagation()}
            />

            {/* Next */}
            {images.length > 1 && (
              <button
                className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-10"
                onClick={e => { e.stopPropagation(); next(); }}
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            )}

            {/* Dot indicators */}
            {images.length > 1 && images.length <= 10 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_: string, i: number) => (
                  <button
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${i === lightboxIdx ? 'bg-white w-4' : 'bg-white/40'}`}
                    onClick={e => { e.stopPropagation(); setLightboxIdx(i); }}
                  />
                ))}
              </div>
            )}

            {/* Thumbnail strip at bottom */}
            {images.length > 1 && (
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-2 max-w-[90vw] overflow-x-auto pb-1">
                {images.map((url: string, i: number) => (
                  <button
                    key={i}
                    onClick={e => { e.stopPropagation(); setLightboxIdx(i); }}
                    className={`shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === lightboxIdx ? 'border-white opacity-100' : 'border-transparent opacity-50 hover:opacity-75'}`}
                  >
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Events() {
  const { data: events, isLoading } = useEvents();
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

  return (
    <Layout>
      <div className="bg-background py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-bold mb-6 text-[#e25a87]">Our Events</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with our latest community programs, workshops, and celebrations.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-96 rounded-3xl bg-muted animate-pulse" />)}
          </div>
        ) : events && events.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {events.map((event, idx) => {
              const images = event.driveImageUrl
                ? event.driveImageUrl.split(',').map((u: string) => u.trim()).filter(Boolean)
                : [];
              const ytId = event.youtubeUrl ? getYoutubeId(event.youtubeUrl) : null;
              const hasMedia = images.length > 0 || !!ytId;
              const totalCount = images.length + (ytId ? 1 : 0);

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-card rounded-3xl border border-border shadow-lg overflow-hidden flex flex-col cursor-pointer group"
                  onClick={() => setSelectedEvent(event)}
                >
                  {/* Primary media preview */}
                  <div className="relative w-full aspect-video bg-muted overflow-hidden">
                    {ytId ? (
                      <img
                        src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                        alt={event.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : images.length > 0 ? (
                      <img
                        src={images[0]}
                        alt={event.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={e => (e.currentTarget.style.display = 'none')}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <ImageIcon className="w-12 h-12 opacity-20" />
                      </div>
                    )}

                    {/* Date badge */}
                    <div className="absolute top-4 left-4 bg-white shadow-md px-4 py-2 rounded-xl text-center z-10">
                      <div className="text-xs text-pink-500 uppercase font-bold">{format(new Date(event.date), 'MMM')}</div>
                      <div className="text-2xl font-bold text-gray-800 leading-none">{format(new Date(event.date), 'dd')}</div>
                    </div>

                    {/* Media count badge */}
                    {totalCount > 1 && (
                      <div className="absolute top-4 right-4 bg-black/60 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 z-10">
                        <Images className="w-3.5 h-3.5" />
                        {totalCount} {ytId && images.length > 0 ? 'media' : images.length > 1 ? 'photos' : 'video'}
                      </div>
                    )}

                    {/* YouTube play overlay */}
                    {ytId && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="w-7 h-7 text-white fill-white ml-1" />
                        </div>
                      </div>
                    )}

                    {/* Hover overlay with "View Gallery" */}
                    {hasMedia && (
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-gray-800 font-semibold text-sm px-5 py-2.5 rounded-full shadow-lg">
                          View Gallery
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Thumbnail strip if multiple images */}
                  {images.length > 1 && (
                    <div className="flex gap-1 px-2 pt-2">
                      {images.slice(1, 5).map((url: string, i: number) => (
                        <div key={i} className="flex-1 h-14 rounded-lg overflow-hidden bg-gray-100 relative">
                          <img
                            src={url}
                            alt=""
                            className="w-full h-full object-cover"
                            onError={e => (e.currentTarget.parentElement!.style.display = 'none')}
                          />
                          {i === 3 && images.length > 5 && (
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold text-sm">
                              +{images.length - 5}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{event.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3 bg-muted/50 p-2.5 rounded-lg w-fit">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      {event.location}
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-sm flex-1 line-clamp-3">
                      {event.description}
                    </p>
                    {hasMedia && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <span className="text-sm text-primary font-medium group-hover:underline">
                          Click to view all {totalCount > 1 ? `${totalCount} ` : ''}media →
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed">
            <Calendar className="w-16 h-16 mx-auto text-muted-foreground opacity-30 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No events currently</h3>
            <p className="text-muted-foreground">Please check back later for upcoming events.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
        )}
      </AnimatePresence>
    </Layout>
  );
}
