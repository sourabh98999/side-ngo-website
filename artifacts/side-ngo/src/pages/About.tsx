import React from 'react';
import { Layout } from '@/components/Layout';
import { motion } from 'framer-motion';
import {
  BookOpen, Laptop, DollarSign, Baby, ShieldCheck, HandHeart
} from 'lucide-react';

const programs = [
  {
    title: 'Education',
    desc: 'Providing Remedial Classes and comprehensive Child & Parents Counseling to ensure strong educational foundations.',
    icon: BookOpen,
    color: 'bg-pink-100 text-pink-600',
    borderColor: '#f472b6',
    glow: 'rgba(244,114,182,0.55)',
  },
  {
    title: 'Skill Development',
    desc: 'Empowering youth and women through Computer Training, Cutting & Tailoring, Beauty Culture, and Mehndi Designing.',
    icon: Laptop,
    color: 'bg-purple-100 text-purple-600',
    borderColor: '#a78bfa',
    glow: 'rgba(167,139,250,0.55)',
  },
  {
    title: 'Micro Finance',
    desc: 'Fostering financial independence via Self Help Groups (SHG), SHG federations, Income Generation, and Entrepreneurship Support.',
    icon: DollarSign,
    color: 'bg-emerald-100 text-emerald-600',
    borderColor: '#34d399',
    glow: 'rgba(52,211,153,0.55)',
  },
  {
    title: 'Child & Youth Development',
    desc: 'NCP programs, Latent Development and Personality Training to nurture the potential of young minds.',
    icon: Baby,
    color: 'bg-orange-100 text-orange-600',
    borderColor: '#fb923c',
    glow: 'rgba(251,146,60,0.55)',
  },
  {
    title: 'Women Empowerment',
    desc: 'Organizing Day Celebrations, Legal Awareness camps, Mohalla Sabhas, and Exposure Visits to elevate women\'s status.',
    icon: ShieldCheck,
    color: 'bg-rose-100 text-rose-600',
    borderColor: '#fb7185',
    glow: 'rgba(251,113,133,0.55)',
  },
  {
    title: 'Community Work',
    desc: 'Grassroots community engagement and social development initiatives across New Delhi.',
    icon: HandHeart,
    color: 'bg-teal-100 text-teal-600',
    borderColor: '#2dd4bf',
    glow: 'rgba(45,212,191,0.55)',
  },
];

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-secondary/10 py-20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-display font-bold mb-6 text-[#e25a87]">About SIDE</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Society for Integrated Development Through Empowerment
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="prose prose-lg prose-p:text-muted-foreground max-w-none"
          >
            <h2 className="font-display text-4xl text-foreground mb-6">Our History</h2>
            <p>
              SIDE is founded, run and managed by the SMMI (Salesian Missionaries of Mary Immaculate) sisters.
              Our mission is to spread the compassionate love of Jesus through social ministry, standing as a testament
              to the relentless faith of the people and their love for Jesus since 1975.
            </p>
            <p>
              Registered under the Societies Registration Act XXI Of 1860 (S/489/District. South/2011), we have grown
              from a small initiative to a structured organization deeply rooted in the communities of New Delhi.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-muted relative"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/hero-about.png`}
              alt="Community support"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Patron Saint */}
        <div className="bg-card rounded-3xl p-10 lg:p-16 border border-border shadow-lg mb-24">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-6 text-foreground">Our Patron Saint</h2>
            <h3 className="text-xl font-medium text-primary mb-6">St. Francis De Sales</h3>
            <p className="text-lg text-muted-foreground italic leading-relaxed">
              "He taught us through his exemplary life, teachings and writings to follow Jesus who is meek and humble of heart
              and witness His love through salesian virtues of Love, Simplicity, Amenity, Hospitality, Kindness."
            </p>
          </div>
        </div>

        {/* All 6 Programs */}
        <div className="mb-20">
          <h2 className="text-4xl font-display font-bold text-center mb-16">Comprehensive Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((prog, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="bg-background p-8 rounded-2xl transition-all duration-300 flex gap-5 items-start"
                style={{
                  border: `1.5px solid ${prog.borderColor}`,
                  boxShadow: `0 0 10px ${prog.glow}, 0 0 24px ${prog.glow}, inset 0 0 8px ${prog.glow.replace('0.55', '0.10')}`,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 0 16px ${prog.glow}, 0 0 40px ${prog.glow}, 0 0 60px ${prog.glow.replace('0.55','0.30')}, inset 0 0 12px ${prog.glow.replace('0.55','0.15')}`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 0 10px ${prog.glow}, 0 0 24px ${prog.glow}, inset 0 0 8px ${prog.glow.replace('0.55', '0.10')}`;
                }}
              >
                <div className={`w-12 h-12 rounded-xl ${prog.color} flex items-center justify-center shrink-0 mt-0.5`}>
                  <prog.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{prog.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{prog.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
