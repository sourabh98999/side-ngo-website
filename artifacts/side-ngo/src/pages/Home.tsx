import React from 'react';
import { Layout } from '@/components/Layout';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Heart, BookOpen, GraduationCap, Users } from 'lucide-react';
import { useEvents } from '@/hooks/use-events';
import { format } from 'date-fns';

export default function Home() {
  const { data: events, isLoading: eventsLoading } = useEvents();
  const latestEvents = events?.slice(0, 3) || [];

  const stats = [
    { label: 'Years of Service', value: '45+', icon: Heart },
    { label: 'Women Empowered', value: '10k+', icon: Users },
    { label: 'Children Educated', value: '25k+', icon: GraduationCap },
  ];

  const programs = [
    { title: 'Education', desc: 'Remedial classes & counseling', icon: BookOpen, color: 'bg-pink-100 text-pink-600' },
    { title: 'Skill Development', desc: 'Computer & vocational training', icon: Users, color: 'bg-purple-100 text-purple-600' },
    { title: 'Micro Finance', desc: 'Self Help Groups & entrepreneurship', icon: Heart, color: 'bg-emerald-100 text-emerald-600' },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-home.png`} 
            alt="Women and children illustration" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 uppercase tracking-wider">
              Since 1975
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 leading-tight">
              Working Towards a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Brighter Future</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              Founded by SMMI sisters, SIDE is a New Delhi based NGO dedicated to the holistic development and empowerment of women and children in marginalized communities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/about" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary text-white font-semibold shadow-lg shadow-primary/30 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                Discover Our Mission
              </Link>
              <Link 
                href="/join" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-foreground border-2 border-border font-semibold hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center gap-2"
              >
                Volunteer With Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-8 rounded-3xl bg-background border border-border shadow-sm"
              >
                <div className="w-16 h-16 rounded-full bg-secondary/20 text-secondary flex items-center justify-center mb-6">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl font-display font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Programs preview */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-[url('/images/pattern-bg.png')] opacity-40 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Our Core Programs</h2>
            <p className="text-muted-foreground text-lg">We focus on sustainable development through integrated approaches that empower communities from within.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((prog, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white border border-border/50 shadow-xl shadow-black/5 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl ${prog.color} flex items-center justify-center mb-6`}>
                  <prog.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{prog.title}</h3>
                <p className="text-muted-foreground mb-6">{prog.desc}</p>
                <Link href="/about" className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Events */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Latest Events</h2>
              <p className="text-muted-foreground">See our recent activities and community engagements.</p>
            </div>
            <Link href="/events" className="hidden md:flex px-6 py-2 rounded-full border-2 border-border font-semibold hover:border-primary hover:text-primary transition-colors">
              View All
            </Link>
          </div>

          {eventsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => <div key={i} className="h-96 bg-muted rounded-3xl animate-pulse"></div>)}
            </div>
          ) : latestEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestEvents.map((event) => (
                <div key={event.id} className="group rounded-3xl overflow-hidden bg-background border border-border shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="h-48 bg-muted relative overflow-hidden">
                    {event.driveImageUrl ? (
                      <img src={event.driveImageUrl} alt={event.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full bg-secondary/20 flex items-center justify-center">
                        <Heart className="w-12 h-12 text-secondary opacity-50" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary">
                      {format(new Date(event.date), 'MMM dd, yyyy')}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 line-clamp-1">{event.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{event.description}</p>
                    <div className="text-sm font-medium text-foreground opacity-80 flex items-center gap-2">
                      📍 {event.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground bg-background rounded-3xl border border-dashed">
              No recent events found.
            </div>
          )}
          
          <div className="mt-8 text-center md:hidden">
             <Link href="/events" className="inline-flex px-6 py-3 rounded-full bg-primary/10 text-primary font-semibold">
              View All Events
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
