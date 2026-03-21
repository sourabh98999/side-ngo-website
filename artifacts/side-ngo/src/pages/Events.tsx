import React from 'react';
import { Layout } from '@/components/Layout';
import { useEvents } from '@/hooks/use-events';
import { format } from 'date-fns';
import { Calendar, MapPin, Video, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

function getYoutubeId(url: string) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export default function Events() {
  const { data: events, isLoading } = useEvents();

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
            {[1, 2, 3, 4].map(i => <div key={i} className="h-96 rounded-3xl bg-muted animate-pulse"></div>)}
          </div>
        ) : events && events.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {events.map((event, idx) => (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card rounded-3xl border border-border shadow-lg overflow-hidden flex flex-col"
              >
                {/* Media Section */}
                {(() => {
                  const images = event.driveImageUrl
                    ? event.driveImageUrl.split(',').map((u: string) => u.trim()).filter(Boolean)
                    : [];
                  const ytId = event.youtubeUrl ? getYoutubeId(event.youtubeUrl) : null;
                  return (
                    <div className="relative">
                      {/* Primary media */}
                      <div className="w-full aspect-video bg-muted relative">
                        {ytId ? (
                          <iframe
                            className="w-full h-full"
                            src={`https://www.youtube.com/embed/${ytId}`}
                            title={event.name}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : images.length > 0 ? (
                          <img src={images[0]} alt={event.name} className="w-full h-full object-cover" onError={e => (e.currentTarget.style.display = 'none')} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            <ImageIcon className="w-12 h-12 opacity-20" />
                          </div>
                        )}
                        <div className="absolute top-4 left-4 bg-white shadow-md px-4 py-2 rounded-xl text-center">
                          <div className="text-xs text-muted-foreground uppercase font-bold">{format(new Date(event.date), 'MMM')}</div>
                          <div className="text-2xl font-bold text-primary leading-none">{format(new Date(event.date), 'dd')}</div>
                        </div>
                      </div>
                      {/* Additional images grid */}
                      {images.length > 1 && (
                        <div className={`grid gap-1 p-1 bg-muted/20 ${images.length === 2 ? 'grid-cols-2' : images.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
                          {images.slice(1).map((url: string, i: number) => (
                            <img
                              key={i}
                              src={url}
                              alt={`${event.name} photo ${i + 2}`}
                              className="w-full h-20 object-cover rounded"
                              onError={e => (e.currentTarget.style.display = 'none')}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Content Section */}
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-foreground mb-4">{event.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 bg-muted/50 p-3 rounded-lg w-fit">
                    <MapPin className="w-4 h-4 text-primary" />
                    {event.location}
                  </div>
                  <p className="text-muted-foreground leading-relaxed flex-1">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed">
            <Calendar className="w-16 h-16 mx-auto text-muted-foreground opacity-30 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No events currently</h3>
            <p className="text-muted-foreground">Please check back later for upcoming events.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
