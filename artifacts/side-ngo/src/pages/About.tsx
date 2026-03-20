import React from 'react';
import { Layout } from '@/components/Layout';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-secondary/10 py-20 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-display font-bold text-foreground mb-6">About SIDE</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Society for Integrated Development Through Empowerment
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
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

        {/* Programs Detail */}
        <div className="mb-20">
          <h2 className="text-4xl font-display font-bold text-center mb-16">Comprehensive Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors">
              <h3 className="text-2xl font-bold mb-4 text-primary">Education</h3>
              <p className="text-muted-foreground">Providing Remedial Classes and comprehensive Child & Parents Counseling to ensure strong educational foundations.</p>
            </div>
            <div className="bg-background border border-border p-8 rounded-2xl hover:border-secondary/50 transition-colors">
              <h3 className="text-2xl font-bold mb-4 text-secondary">Skill Development</h3>
              <p className="text-muted-foreground">Empowering youth and women through Computer Training, Cutting & Tailoring, Beauty Culture, and Mehndi Designing.</p>
            </div>
            <div className="bg-background border border-border p-8 rounded-2xl hover:border-accent/50 transition-colors">
              <h3 className="text-2xl font-bold mb-4 text-[#ab85e0] border-t-[#ab85e0] border-r-[#ab85e0] border-b-[#ab85e0] border-l-[#ab85e0]">Micro Finance</h3>
              <p className="text-muted-foreground">Fostering financial independence via Self Help Groups (SHG), SHG federations, Income Generation, and Entrepreneurship Support.</p>
            </div>
            <div className="bg-background border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors">
              <h3 className="text-2xl font-bold mb-4 text-primary">Women Empowerment</h3>
              <p className="text-muted-foreground">Organizing Day Celebrations, Legal Awareness camps, Mohalla Sabhas, and Exposure Visits to elevate women's status.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
