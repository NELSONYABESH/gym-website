/**
 * APEX ATHLETICS Premium Gym & High-Performance Sanctuary
 * Core Application Vanilla TypeScript Logic
 * Fully supports live Supabase DB & Auth + Seamless robust localStorage fallback.
 */

import './index.css';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { createIcons, icons } from 'lucide';

// ==========================================
// 1. SUPABASE CONNECTION CONFIGURATION
// ==========================================

// Attempt to read from Vite env variables
const SUPABASE_URL = ((import.meta as any).env.VITE_SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = ((import.meta as any).env.VITE_SUPABASE_ANON_KEY || '').trim();

let supabase: SupabaseClient | null = null;
let isUsingSupabase = false;

try {
  if (SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_URL.startsWith('https://')) {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    isUsingSupabase = true;
    console.log('★ APEX ATHLETICS: Supabase client successfully initialized.');
  } else {
    console.warn('⚠️ APEX ATHLETICS: Supabase credentials missing or invalid. Falling back to secure LocalStorage state.');
  }
} catch (error) {
  console.error('⚠️ APEX ATHLETICS: Error initializing Supabase. Falling back to LocalStorage.', error);
}

// ==========================================
// 2. DEFAULT SEED STATE (fallback)
// ==========================================

const DEFAULT_OFFERS = [
  {
    id: 1,
    title: "Join Today and Get 30% OFF!",
    description: "Unlock absolute elite access, bio-mechanically optimized machine hubs, Master Coach 1-on-1 consultations, and private steam room bays for an exclusive 30% discount on annual signups.",
    button_text: "CLAIM REIGN PASS NOW",
    start_date: "2026-07-01",
    end_date: "2026-07-31",
    active: true
  }
];

const DEFAULT_PROGRAMS = [
  {
    id: 1,
    title: "Strength & Conditioning",
    description: "Low-rep progressive athletic loading focusing on bio-mechanically correct compound movements, core resilience, and absolute explosive output.",
    image_url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "CrossFit Intensity",
    description: "High-octane industrial barbell complexes, heavy dynamic tire flips, rowing intervals, and battle rope loops for maximal cardiovascular adaptation.",
    image_url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Muscle Gain Hypertrophy",
    description: "Scientific tissue-overload frameworks employing specialized custom resistance profiles to stimulate maximum protein synthesis and muscular size.",
    image_url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "Zen Yoga Sanctuary",
    description: "Soundproofed hardwood floor sanctuary guiding focused hot Vinyasa postures, core-centric dynamic balances, and mindful breathing.",
    image_url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Fat Loss Shred",
    description: "Continuous heart-rate guided intervals pairing aerobic base zones with dynamic resistance circuits to stimulate intense fat oxidation.",
    image_url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
  }
];

const DEFAULT_TRAINERS = [
  {
    id: 1,
    name: "Alex Rivers",
    experience: "12 Years",
    certifications: "NASM Master Coach, Master Powerlifter, CSCS",
    image_url: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80",
    insta_url: "https://instagram.com",
    twit_url: "https://twitter.com"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    experience: "8 Years",
    certifications: "CrossFit Level 3, Sports Nutritionist, BS Physical Ed",
    image_url: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&q=80",
    insta_url: "https://instagram.com",
    twit_url: "https://twitter.com"
  },
  {
    id: 3,
    name: "Marcus Vance",
    experience: "10 Years",
    certifications: "IFBB Pro Trainer, BS Kinesiology, Corrective Exercise Spc",
    image_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    insta_url: "https://instagram.com",
    twit_url: "https://twitter.com"
  },
  {
    id: 4,
    name: "Elena Rostova",
    experience: "9 Years",
    certifications: "E-RYT 500 Yoga Alliance, Mindful Breathing Mentor",
    image_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    insta_url: "https://instagram.com",
    twit_url: "https://twitter.com"
  }
];

const DEFAULT_MEMBERSHIP_PLANS = [
  {
    id: 1,
    name: "Monthly",
    price: "$79",
    duration: "Per Month",
    benefits: ["Elite Resitance Zone Access", "Cardio VO2 Track Access", "Locker & Shower Amenities", "Complimentary Keycard Pass", "2 Guest Barcodes Monthly"]
  },
  {
    id: 2,
    name: "Quarterly",
    price: "$199",
    duration: "3 Months",
    benefits: ["All Monthly Plan Benefits", "3 Private Master Coach Consults", "Premium Steam Room Bays Entry", "Cold-Plunge Hydrowork Entry", "Nutritional Template Builder"]
  },
  {
    id: 3,
    name: "Half-Yearly",
    price: "$349",
    duration: "6 Months",
    benefits: ["All Quarterly Plan Benefits", "Unlimited Steam Bath & Cold Plunge", "6 Private 1-on-1 Sessions", "Custom Bio-Mechanical Analysis", "Free APEX Hoody Gear Pack"]
  },
  {
    id: 4,
    name: "Annual Elite",
    price: "$599",
    duration: "12 Months",
    benefits: ["24/7 VIP Keycard Ingress", "All Premium Facility Amenities", "12 Master Coaching Milestones", "Bespoke Lifestyle Coaching Suite", "Personal Recovery Locker", "10% Discount on Bar Cafe Shop"]
  }
];

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    name: "David K.",
    role: "Powerlifting Competitor",
    rating: 5,
    image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    text: "Apex Athletics completely re-engineered my athletic capacity. The biomechanics of their machine selection are perfect, and the coaches hold a level of expertise you won't find anywhere else."
  },
  {
    id: 2,
    name: "Sophia M.",
    role: "CrossFit Enthusiast",
    rating: 5,
    image_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    text: "The sanitation standards are surgical, and the community of high-performers keeps me incredibly motivated. The steam room is absolute luxury after a ruthless CrossFit loop."
  },
  {
    id: 3,
    name: "James L.",
    role: "Tech Executive",
    rating: 5,
    image_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    text: "My lifestyle is chaotic, but my VIP keycard lets me grind at 4:00 AM in peace. Best health investment I have made in a decade."
  }
];

const DEFAULT_FAQ = [
  {
    id: 1,
    question: "Are luxury steam rooms included in standard plans?",
    answer: "Yes, steam rooms, cold-plunges, lock bay entries, and keyless secure units are complimentary for all Quarterly, Half-Yearly, and Annual members."
  },
  {
    id: 2,
    question: "Can I freeze or pause my billing cycle?",
    answer: "Absolutely. All active multi-month plans can request a complimentary pause of up to 30 days per calendar year. Email desk@apex-athletics.co to submit a freeze schedule."
  },
  {
    id: 3,
    question: "Is there a trial period available?",
    answer: "Yes, we provide a 1-day complimentary VIP experience pass containing full training and spa access for verified Metropolis residents. Submit the Get Started form to secure yours."
  }
];

const DEFAULT_GALLERY = [
  {
    id: 1,
    title: "Heavy Deadlift Platform",
    category: "Strength",
    image_url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Surgical Locker Bay",
    category: "Recovery",
    image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Woodway Cardio Suite",
    category: "Cardio",
    image_url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=600&q=80"
  }
];

// Helper to initialize local storage data
const getLocalData = (key: string, defaultValue: any) => {
  const data = localStorage.getItem(`apex_athletics_${key}`);
  if (!data) {
    localStorage.setItem(`apex_athletics_${key}`, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(data);
};

const setLocalData = (key: string, value: any) => {
  localStorage.setItem(`apex_athletics_${key}`, JSON.stringify(value));
};

// ==========================================
// 3. CORE SYSTEM CONTROLLER
// ==========================================

class AppController {
  // Local state replicas
  leads: any[] = [];
  offers: any[] = [];
  programs: any[] = [];
  trainers: any[] = [];
  plans: any[] = [];
  testimonials: any[] = [];
  faq: any[] = [];
  gallery: any[] = [];
  announcement: string = "★ APEX ATHLETICS IS NOW OPEN 24/7 FOR ELITE MEMBERS • GET 30% OFF ANNUAL SIGNUPS TODAY • DISCOVER YOUR LIMITLESS POTENTIAL ★";

  constructor() {
    this.initializeState();
  }

  async initializeState() {
    // Fill local memory from LocalStorage replicas first (ensures offline reliability)
    this.leads = getLocalData('leads', []);
    this.offers = getLocalData('offers', DEFAULT_OFFERS);
    this.programs = getLocalData('programs', DEFAULT_PROGRAMS);
    this.trainers = getLocalData('trainers', DEFAULT_TRAINERS);
    this.plans = getLocalData('plans', DEFAULT_MEMBERSHIP_PLANS);
    this.testimonials = getLocalData('testimonials', DEFAULT_TESTIMONIALS);
    this.faq = getLocalData('faq', DEFAULT_FAQ);
    this.gallery = getLocalData('gallery', DEFAULT_GALLERY);
    this.announcement = localStorage.getItem('apex_athletics_announcement') || this.announcement;

    // Load data from live Supabase if connected
    if (isUsingSupabase && supabase) {
      await this.fetchFromSupabase();
    }

    this.renderAllUIElements();
    this.updateAdminDashboardUI();
  }

  // Fetch all tables from live Supabase DB
  async fetchFromSupabase() {
    try {
      console.log('🔄 Fetching real-time parameters from Supabase...');
      
      // 1. Fetch Offers
      const { data: dbOffers, error: offersErr } = await supabase!.from('offers').select('*').order('created_at', { ascending: false });
      if (!offersErr && dbOffers && dbOffers.length > 0) {
        this.offers = dbOffers;
        setLocalData('offers', dbOffers);
      }

      // 2. Fetch Programs
      const { data: dbPrograms, error: progErr } = await supabase!.from('programs').select('*').order('id', { ascending: true });
      if (!progErr && dbPrograms && dbPrograms.length > 0) {
        this.programs = dbPrograms;
        setLocalData('programs', dbPrograms);
      }

      // 3. Fetch Trainers
      const { data: dbTrainers, error: trainErr } = await supabase!.from('trainers').select('*').order('id', { ascending: true });
      if (!trainErr && dbTrainers && dbTrainers.length > 0) {
        this.trainers = dbTrainers;
        setLocalData('trainers', dbTrainers);
      }

      // 4. Fetch Memberships
      const { data: dbPlans, error: plansErr } = await supabase!.from('membership_plans').select('*').order('id', { ascending: true });
      if (!plansErr && dbPlans && dbPlans.length > 0) {
        this.plans = dbPlans;
        setLocalData('plans', dbPlans);
      }

      // 5. Fetch Testimonials
      const { data: dbTestimonials, error: testErr } = await supabase!.from('testimonials').select('*').order('id', { ascending: true });
      if (!testErr && dbTestimonials && dbTestimonials.length > 0) {
        this.testimonials = dbTestimonials;
        setLocalData('testimonials', dbTestimonials);
      }

      // 6. Fetch FAQs
      const { data: dbFaq, error: faqErr } = await supabase!.from('faq').select('*').order('id', { ascending: true });
      if (!faqErr && dbFaq && dbFaq.length > 0) {
        this.faq = dbFaq;
        setLocalData('faq', dbFaq);
      }

      // 7. Fetch Gallery
      const { data: dbGallery, error: gallErr } = await supabase!.from('gallery').select('*').order('id', { ascending: true });
      if (!gallErr && dbGallery && dbGallery.length > 0) {
        this.gallery = dbGallery;
        setLocalData('gallery', dbGallery);
      }

      // 8. Fetch settings (Announcement)
      const { data: dbSettings, error: setErr } = await supabase!.from('settings').select('*').eq('key', 'announcement').single();
      if (!setErr && dbSettings) {
        this.announcement = dbSettings.value;
        localStorage.setItem('apex_athletics_announcement', dbSettings.value);
      }

      // 9. Fetch Leads (Requires Admin Authentication - handled on dashboard fetch)
      await this.fetchLeadsFromSupabase();

    } catch (e) {
      console.error('⚠️ Error fetching live Supabase tables, running fallback state.', e);
    }
  }

  // Fetch leads specifically (guarded by admin auth check)
  async fetchLeadsFromSupabase() {
    if (!isUsingSupabase || !supabase) return;
    
    // Check if user is actively logged into Supabase
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const { data: dbLeads, error: leadsErr } = await supabase.from('gym_leads').select('*').order('created_at', { ascending: false });
      if (!leadsErr && dbLeads) {
        this.leads = dbLeads;
        setLocalData('leads', dbLeads);
      }
    }
  }

  // Dynamic public layout renderers
  renderAllUIElements() {
    this.renderAnnouncementBar();
    this.renderPromoBadge();
    this.renderPrograms();
    this.renderTrainers();
    this.renderGallery();
    this.renderMembershipPlans();
    this.renderTestimonials();
    this.renderFaq();
    
    // Re-trigger Lucide icon instantiation
    createIcons({ icons });

    // Wire up the gym animation theme (scroll reveals, stat counters, kinetic accents)
    initGymAnimationTheme();
  }

  renderAnnouncementBar() {
    const textEl = document.getElementById('announcement-text');
    if (textEl) {
      // Repeat the text to ensure perfect seamless looping animation
      const cleanAnnouncement = this.announcement.replace(/★/g, '•');
      textEl.innerHTML = `★ ${this.announcement} ★ &nbsp; &nbsp; &nbsp; &nbsp; ★ ${this.announcement} ★`;
    }
  }

  renderPromoBadge() {
    const activeOffer = this.offers.find(o => o.active);
    const offerBadge = document.getElementById('hero-offer-badge');
    const offerText = document.getElementById('hero-offer-title-text');
    
    if (activeOffer) {
      if (offerBadge) offerBadge.classList.remove('hidden');
      if (offerText) {
        offerText.innerText = `${activeOffer.title.toUpperCase()} — ${activeOffer.description.substring(0, 70).toUpperCase()}...`;
      }
    } else {
      if (offerBadge) offerBadge.classList.add('hidden');
    }
  }

  renderPrograms() {
    const container = document.getElementById('programs-container');
    if (!container) return;
    
    container.innerHTML = this.programs.map(prog => `
      <div id="prog-card-${prog.id}" class="glass-card glass-card-hover rounded-2xl overflow-hidden border border-neutral-800/40 relative group">
        <div class="h-60 relative overflow-hidden">
          <img src="${prog.image_url}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="${prog.title}" />
          <div class="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent"></div>
        </div>
        <div class="p-6 relative">
          <h3 class="font-display font-black text-xl text-white uppercase group-hover:text-brand transition-colors">${prog.title}</h3>
          <p class="text-neutral-400 text-sm mt-3 leading-relaxed">${prog.description}</p>
          <div class="mt-6 flex items-center gap-1 text-xs font-bold text-brand font-mono group-hover:translate-x-1 transition-transform">
            EXPLORE ROUTINES <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderTrainers() {
    const container = document.getElementById('trainers-container');
    if (!container) return;
    
    container.innerHTML = this.trainers.map(trainer => `
      <div id="trainer-card-${trainer.id}" class="glass-card glass-card-hover rounded-2xl overflow-hidden border border-neutral-800/40 relative group text-center">
        <div class="aspect-[3/4] relative overflow-hidden bg-neutral-900">
          <img src="${trainer.image_url}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="${trainer.name}" />
          <div class="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"></div>
          
          <!-- Experience Badge -->
          <span class="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-neutral-800 text-brand text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            ${trainer.experience} EXP
          </span>
        </div>
        <div class="p-5">
          <h3 class="font-display font-bold text-lg text-white group-hover:text-brand transition-colors">${trainer.name}</h3>
          <p class="text-neutral-500 text-xs font-mono mt-1 font-semibold uppercase tracking-wider h-8 overflow-hidden">${trainer.certifications}</p>
          
          <!-- Socials -->
          <div class="flex items-center justify-center space-x-3 mt-4 text-neutral-400">
            <a href="${trainer.insta_url || '#'}" target="_blank" class="hover:text-brand transition-colors"><i data-lucide="instagram" class="w-4 h-4"></i></a>
            <a href="${trainer.twit_url || '#'}" target="_blank" class="hover:text-brand transition-colors"><i data-lucide="twitter" class="w-4 h-4"></i></a>
            <a href="#lead-form" class="hover:text-brand transition-colors text-[10px] font-mono font-bold border border-neutral-800 hover:border-brand/30 px-3 py-1 rounded-full uppercase">Book Coach</a>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderGallery() {
    const container = document.getElementById('gallery-container');
    if (!container) return;
    
    container.innerHTML = this.gallery.map(img => `
      <div id="gallery-card-${img.id}" class="glass-card rounded-2xl overflow-hidden border border-neutral-800/40 relative group cursor-pointer">
        <div class="aspect-[4/3] overflow-hidden">
          <img src="${img.image_url}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="${img.title}" />
        </div>
        <!-- Absolute overlay -->
        <div class="absolute inset-0 bg-neutral-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 border border-brand/20 rounded-2xl">
          <span class="text-brand font-mono text-[10px] uppercase font-bold tracking-widest">${img.category}</span>
          <h4 class="font-display font-bold text-white text-base mt-1">${img.title}</h4>
        </div>
      </div>
    `).join('');
  }

  renderMembershipPlans() {
    const container = document.getElementById('plans-container');
    if (!container) return;
    
    container.innerHTML = this.plans.map(plan => {
      const isAnnual = plan.name.toLowerCase().includes('annual') || plan.id === 4;
      return `
        <div id="plan-card-${plan.id}" class="glass-card rounded-2xl border ${isAnnual ? 'border-brand/40 shadow-[0_0_20px_rgba(255,78,32,0.1)]' : 'border-neutral-800/40'} p-8 flex flex-col justify-between relative overflow-hidden group">
          ${isAnnual ? '<div class="absolute top-0 right-0 bg-brand text-black font-extrabold text-[10px] tracking-widest uppercase px-6 py-1.5 rotate-45 translate-x-7 translate-y-3 shadow-sm">VIP ACC</div>' : ''}
          
          <div class="space-y-6">
            <div>
              <h3 class="font-display font-black text-xl text-white uppercase">${plan.name}</h3>
              <p class="text-neutral-500 text-xs mt-1 font-mono">${plan.duration}</p>
            </div>

            <div class="flex items-baseline gap-1">
              <span class="font-display font-black text-4xl text-white tracking-tight">${plan.price}</span>
              <span class="text-neutral-500 text-xs font-mono">USD</span>
            </div>

            <ul class="space-y-3 pt-4 border-t border-neutral-900">
              ${(Array.isArray(plan.benefits) ? plan.benefits : JSON.parse(plan.benefits || '[]')).map((benefit: string) => `
                <li class="flex items-start gap-2.5 text-xs text-neutral-300">
                  <i data-lucide="check" class="w-4 h-4 text-brand shrink-0 mt-0.5"></i>
                  <span>${benefit}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="pt-8">
            <a href="#lead-form" class="block w-full text-center py-3.5 rounded-xl font-extrabold text-xs tracking-wider uppercase transition-all ${isAnnual ? 'bg-brand text-black glow-btn' : 'bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-800'}">
              SELECT PLAN
            </a>
          </div>
        </div>
      `;
    }).join('');
  }

  renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    if (!container) return;
    
    container.innerHTML = this.testimonials.map(t => `
      <div id="test-card-${t.id}" class="glass-card p-8 rounded-2xl border border-neutral-800/40 relative flex flex-col justify-between">
        <div class="space-y-4">
          <!-- Stars -->
          <div class="flex text-brand">
            ${Array.from({ length: t.rating }).map(() => `<i data-lucide="star" class="w-4 h-4 fill-current"></i>`).join('')}
          </div>
          <p class="text-neutral-300 text-xs italic leading-relaxed font-mono">
            "${t.text}"
          </p>
        </div>

        <div class="flex items-center gap-4 mt-6 pt-4 border-t border-neutral-900/60">
          <img src="${t.image_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}" class="w-10 h-10 rounded-full object-cover border border-neutral-800" alt="${t.name}" />
          <div>
            <h4 class="text-white text-xs font-bold font-mono">${t.name}</h4>
            <span class="text-neutral-500 text-[10px] font-mono">${t.role}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderFaq() {
    const container = document.getElementById('faq-container');
    if (!container) return;
    
    container.innerHTML = this.faq.map(item => `
      <div id="faq-item-${item.id}" class="glass-card rounded-xl border border-neutral-800/40 overflow-hidden transition-all duration-300">
        <button class="w-full text-left p-5 flex items-center justify-between focus:outline-none group" onclick="toggleFaqAccordion(${item.id})">
          <span class="font-display font-bold text-sm text-white group-hover:text-brand transition-colors uppercase tracking-wide">
            ${item.question}
          </span>
          <div class="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center text-brand transition-transform duration-300" id="faq-icon-${item.id}">
            <i data-lucide="chevron-down" class="w-4 h-4"></i>
          </div>
        </button>
        <div class="hidden p-5 border-t border-neutral-900 bg-neutral-950/20" id="faq-ans-${item.id}">
          <p class="text-neutral-400 text-xs leading-relaxed">
            ${item.answer}
          </p>
        </div>
      </div>
    `).join('');
  }

  // Admin Dashboard rendering
  updateAdminDashboardUI() {
    // 1. Connection Header
    const statusDot = document.getElementById('supabase-status-dot');
    const statusText = document.getElementById('supabase-status-text');
    
    if (isUsingSupabase) {
      if (statusDot) { statusDot.className = 'w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse'; }
      if (statusText) { statusText.innerText = 'SUPABASE LIVE CONNECTION'; }
    } else {
      if (statusDot) { statusDot.className = 'w-2 h-2 rounded-full bg-yellow-500 inline-block'; }
      if (statusText) { statusText.innerText = 'LOCAL SECURE STORAGE MODE'; }
    }

    // 2. Statistics Panel
    const totalLeadsEl = document.getElementById('admin-stat-leads');
    const todayLeadsEl = document.getElementById('admin-stat-today-leads');
    const offersEl = document.getElementById('admin-stat-offers');
    const labelEl = document.getElementById('admin-stat-leads-label');

    if (totalLeadsEl) totalLeadsEl.innerText = String(this.leads.length);
    if (labelEl) labelEl.innerText = isUsingSupabase ? 'Inbound leads fetched from Supabase' : 'Leads saved in LocalStorage replica';
    
    // Count today's leads
    const today = new Date().toDateString();
    const todayLeads = this.leads.filter(lead => {
      const leadDate = new Date(lead.created_at || Date.now()).toDateString();
      return leadDate === today;
    });
    if (todayLeadsEl) todayLeadsEl.innerText = String(todayLeads.length);

    // Active offers count
    const activeOffers = this.offers.filter(o => o.active).length;
    if (offersEl) offersEl.innerText = String(activeOffers);

    // 3. Tab Specific Renderers
    this.renderLeadsTable();
    this.renderAdminOffers();
    this.renderAdminPrograms();
    this.renderAdminTrainers();
    this.renderAdminMembership();
    this.renderAdminFaq();
    this.renderAdminTestimonials();
    this.renderAdminGallery();
  }

  renderLeadsTable() {
    const tbody = document.getElementById('admin-leads-table-body');
    if (!tbody) return;

    if (this.leads.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="9" class="p-8 text-center text-neutral-500 italic">No inbound leads have been submitted yet.</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = this.leads.map(lead => `
      <tr class="hover:bg-neutral-900/40 transition-colors">
        <td class="p-4 text-neutral-500 text-[10px]">${new Date(lead.created_at || Date.now()).toLocaleString()}</td>
        <td class="p-4 font-bold text-white text-[11px]">${lead.name}</td>
        <td class="p-4">${lead.gender}</td>
        <td class="p-4 text-brand font-semibold">${lead.mobile}</td>
        <td class="p-4 text-neutral-400">${lead.location}</td>
        <td class="p-4"><span class="px-2 py-0.5 rounded bg-brand/10 text-brand text-[10px] font-bold uppercase">${lead.fitness_goal}</span></td>
        <td class="p-4 text-neutral-400">${lead.membership_plan}</td>
        <td class="p-4 max-w-[200px] truncate text-neutral-500" title="${lead.message || ''}">${lead.message || '<span class="italic text-neutral-700">None</span>'}</td>
        <td class="p-4 text-center">
          <button onclick="app.deleteLead(${lead.id})" class="text-red-500 hover:text-red-400 font-bold px-2 py-1 bg-red-600/10 hover:bg-red-600/20 rounded font-mono text-[10px]">
            DELETE
          </button>
        </td>
      </tr>
    `).join('');
  }

  renderAdminOffers() {
    const container = document.getElementById('admin-offers-grid');
    if (!container) return;

    container.innerHTML = this.offers.map(offer => `
      <div class="glass-card p-5 rounded-xl border ${offer.active ? 'border-brand/40' : 'border-neutral-900'} relative flex flex-col justify-between h-[200px]">
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-[9px] font-mono font-bold px-2 py-0.5 rounded ${offer.active ? 'bg-brand/15 text-brand' : 'bg-neutral-900 text-neutral-500'}">
              ${offer.active ? 'ACTIVE' : 'INACTIVE'}
            </span>
            <span class="text-[9px] text-neutral-500 font-mono">${offer.start_date} - ${offer.end_date}</span>
          </div>
          <h4 class="font-display font-bold text-base text-white uppercase">${offer.title}</h4>
          <p class="text-neutral-400 text-[11px] leading-normal line-clamp-3">${offer.description}</p>
        </div>

        <div class="flex items-center justify-between border-t border-neutral-900 pt-3">
          <span class="text-[10px] text-brand font-bold">${offer.button_text}</span>
          <div class="flex gap-2">
            <button onclick="app.editOffer(${offer.id})" class="text-brand hover:underline font-bold text-[10px]">EDIT</button>
            <button onclick="app.deleteOffer(${offer.id})" class="text-red-500 hover:underline font-bold text-[10px]">DELETE</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderAdminPrograms() {
    const container = document.getElementById('admin-programs-grid');
    if (!container) return;
    container.innerHTML = this.programs.map(prog => `
      <div class="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 flex justify-between gap-4">
        <div class="w-16 h-16 rounded overflow-hidden shrink-0">
          <img src="${prog.image_url}" class="w-full h-full object-cover" />
        </div>
        <div class="space-y-1 flex-1">
          <h5 class="text-white font-bold text-sm uppercase">${prog.title}</h5>
          <p class="text-neutral-400 text-[10px] line-clamp-2">${prog.description}</p>
          <div class="flex gap-3 pt-1">
            <button onclick="app.editProgram(${prog.id})" class="text-brand text-[10px] font-bold">EDIT</button>
            <button onclick="app.deleteProgram(${prog.id})" class="text-red-500 text-[10px] font-bold">DELETE</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderAdminTrainers() {
    const container = document.getElementById('admin-trainers-grid');
    if (!container) return;
    container.innerHTML = this.trainers.map(t => `
      <div class="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 flex flex-col justify-between">
        <div class="flex gap-4">
          <div class="w-12 h-12 rounded-full overflow-hidden shrink-0">
            <img src="${t.image_url}" class="w-full h-full object-cover" />
          </div>
          <div>
            <h5 class="text-white font-bold text-xs">${t.name}</h5>
            <p class="text-brand text-[9px] font-mono">${t.experience} Experience</p>
            <p class="text-neutral-500 text-[9px] line-clamp-1 mt-0.5">${t.certifications}</p>
          </div>
        </div>
        <div class="flex gap-3 border-t border-neutral-900 mt-4 pt-2">
          <button onclick="app.editTrainer(${t.id})" class="text-brand text-[10px] font-bold">EDIT</button>
          <button onclick="app.deleteTrainer(${t.id})" class="text-red-500 text-[10px] font-bold">DELETE</button>
        </div>
      </div>
    `).join('');
  }

  renderAdminMembership() {
    const container = document.getElementById('admin-membership-grid');
    if (!container) return;
    container.innerHTML = this.plans.map(p => `
      <div class="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 space-y-3">
        <div>
          <h5 class="text-white font-bold text-sm uppercase">${p.name}</h5>
          <p class="text-brand font-mono text-base font-black mt-1">${p.price} / <span class="text-neutral-500 text-[10px] font-normal">${p.duration}</span></p>
        </div>
        <div class="border-t border-neutral-900 pt-2 flex justify-between">
          <span class="text-[9px] text-neutral-500 font-mono">${(Array.isArray(p.benefits) ? p.benefits : JSON.parse(p.benefits || '[]')).length} Benefits</span>
          <button onclick="app.editMembership(${p.id})" class="text-brand text-[10px] font-bold">EDIT PRICE</button>
        </div>
      </div>
    `).join('');
  }

  renderAdminFaq() {
    const container = document.getElementById('admin-faq-list');
    if (!container) return;
    container.innerHTML = this.faq.map(f => `
      <div class="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 flex justify-between items-start gap-4">
        <div class="space-y-1">
          <h5 class="text-white font-bold text-xs uppercase font-mono">Q: ${f.question}</h5>
          <p class="text-neutral-400 text-[11px] leading-relaxed">A: ${f.answer}</p>
        </div>
        <div class="flex gap-3 shrink-0">
          <button onclick="app.editFaq(${f.id})" class="text-brand text-[10px] font-bold">EDIT</button>
          <button onclick="app.deleteFaq(${f.id})" class="text-red-500 text-[10px] font-bold">DELETE</button>
        </div>
      </div>
    `).join('');
  }

  renderAdminTestimonials() {
    const container = document.getElementById('admin-testimonials-grid');
    if (!container) return;
    container.innerHTML = this.testimonials.map(t => `
      <div class="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 flex flex-col justify-between h-[160px]">
        <div>
          <div class="flex items-center gap-2">
            <h5 class="text-white font-bold text-xs">${t.name}</h5>
            <span class="text-[9px] text-neutral-500">(${t.role})</span>
          </div>
          <p class="text-neutral-400 text-[10px] line-clamp-3 mt-1.5 italic">"${t.text}"</p>
        </div>
        <div class="flex gap-3 border-t border-neutral-900 pt-2 mt-3">
          <button onclick="app.editTestimonial(${t.id})" class="text-brand text-[10px] font-bold">EDIT</button>
          <button onclick="app.deleteTestimonial(${t.id})" class="text-red-500 text-[10px] font-bold">DELETE</button>
        </div>
      </div>
    `).join('');
  }

  renderAdminGallery() {
    const container = document.getElementById('admin-gallery-grid');
    if (!container) return;
    container.innerHTML = this.gallery.map(g => `
      <div class="bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 flex gap-4 items-center">
        <div class="w-12 h-12 rounded overflow-hidden shrink-0">
          <img src="${g.image_url}" class="w-full h-full object-cover" />
        </div>
        <div class="flex-1 min-w-0">
          <h5 class="text-white font-bold text-xs truncate">${g.title}</h5>
          <p class="text-brand text-[9px] font-mono">${g.category}</p>
          <div class="flex gap-3 mt-1">
            <button onclick="app.editGallery(${g.id})" class="text-brand text-[9px] font-bold">EDIT</button>
            <button onclick="app.deleteGallery(${g.id})" class="text-red-500 text-[9px] font-bold">DELETE</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================
  // 4. DATABASE MUTATIONS (CRUD)
  // ==========================================

  // LEADS MUTATIONS
  async addLead(leadData: any) {
    const newLead = {
      ...leadData,
      created_at: new Date().toISOString()
    };

    if (isUsingSupabase && supabase) {
      const { data, error } = await supabase.from('gym_leads').insert([newLead]).select();
      if (error) {
        console.error('Supabase Lead Insert Error, saving locally', error);
      } else if (data) {
        this.leads = [data[0], ...this.leads];
        setLocalData('leads', this.leads);
        this.updateAdminDashboardUI();
        return;
      }
    }

    // Fallback/Local insert
    newLead.id = Date.now();
    this.leads = [newLead, ...this.leads];
    setLocalData('leads', this.leads);
    this.updateAdminDashboardUI();
  }

  async deleteLead(id: number) {
    if (confirm('Are you absolutely sure you want to remove this lead coordinates from record?')) {
      if (isUsingSupabase && supabase) {
        const { error } = await supabase.from('gym_leads').delete().eq('id', id);
        if (error) console.error('Supabase delete lead error', error);
      }
      this.leads = this.leads.filter(l => l.id !== id);
      setLocalData('leads', this.leads);
      this.updateAdminDashboardUI();
    }
  }

  // OFFERS MUTATIONS
  async saveOffer(offerData: any) {
    const isEditing = !!offerData.id;

    // Ensure only one offer is active if this one is set to active
    if (offerData.active) {
      this.offers.forEach(o => {
        if (o.id !== offerData.id) o.active = false;
      });
      // If live Supabase, deactivate others first
      if (isUsingSupabase && supabase) {
        await supabase.from('offers').update({ active: false }).neq('id', offerData.id || -1);
      }
    }

    if (isUsingSupabase && supabase) {
      if (isEditing) {
        const { data, error } = await supabase.from('offers').update(offerData).eq('id', offerData.id).select();
        if (!error && data) {
          const idx = this.offers.findIndex(o => o.id === offerData.id);
          this.offers[idx] = data[0];
        }
      } else {
        const { data, error } = await supabase.from('offers').insert([offerData]).select();
        if (!error && data) {
          this.offers = [data[0], ...this.offers];
        }
      }
      setLocalData('offers', this.offers);
    } else {
      // Local Fallback
      if (isEditing) {
        const idx = this.offers.findIndex(o => o.id === offerData.id);
        this.offers[idx] = { ...this.offers[idx], ...offerData };
      } else {
        offerData.id = Date.now();
        this.offers = [offerData, ...this.offers];
      }
      setLocalData('offers', this.offers);
    }

    this.renderAllUIElements();
    this.updateAdminDashboardUI();
  }

  async deleteOffer(id: number) {
    if (confirm('Are you sure you want to delete this offer campaign?')) {
      if (isUsingSupabase && supabase) {
        await supabase.from('offers').delete().eq('id', id);
      }
      this.offers = this.offers.filter(o => o.id !== id);
      setLocalData('offers', this.offers);
      this.renderAllUIElements();
      this.updateAdminDashboardUI();
    }
  }

  // GENERAL CONTENT MUTATIONS (Helper structure for fast modularity)
  async saveContentItem(table: string, id: number | null, payload: any) {
    const isEditing = !!id;

    if (isUsingSupabase && supabase) {
      try {
        if (isEditing) {
          const { data, error } = await supabase.from(table).update(payload).eq('id', id).select();
          if (!error && data) {
            const list = (this as any)[table];
            const idx = list.findIndex((x: any) => x.id === id);
            list[idx] = data[0];
          } else {
            throw error;
          }
        } else {
          const { data, error } = await supabase.from(table).insert([payload]).select();
          if (!error && data) {
            (this as any)[table] = [...(this as any)[table], data[0]];
          } else {
            throw error;
          }
        }
      } catch (e) {
        console.error(`Supabase mutation err on ${table}, falling back to local memory`, e);
        this.saveContentItemLocal(table, id, payload);
      }
    } else {
      this.saveContentItemLocal(table, id, payload);
    }

    setLocalData(table, (this as any)[table]);
    this.renderAllUIElements();
    this.updateAdminDashboardUI();
  }

  saveContentItemLocal(table: string, id: number | null, payload: any) {
    const list = (this as any)[table];
    if (id) {
      const idx = list.findIndex((x: any) => x.id === id);
      list[idx] = { ...list[idx], ...payload };
    } else {
      payload.id = Date.now();
      (this as any)[table] = [...list, payload];
    }
  }

  async deleteContentItem(table: string, id: number) {
    if (confirm(`Are you sure you want to delete this ${table.slice(0, -1)} entry?`)) {
      if (isUsingSupabase && supabase) {
        await supabase.from(table).delete().eq('id', id);
      }
      (this as any)[table] = (this as any)[table].filter((x: any) => x.id !== id);
      setLocalData(table, (this as any)[table]);
      this.renderAllUIElements();
      this.updateAdminDashboardUI();
    }
  }

  // SPECIFIC CONTENT ENTRY EDIT TRIGGER HOOKS
  editOffer(id: number) {
    const offer = this.offers.find(o => o.id === id);
    if (!offer) return;
    
    document.getElementById('offer-form-id')!.setAttribute('value', String(offer.id));
    (document.getElementById('offer-form-title') as HTMLInputElement).value = offer.title;
    (document.getElementById('offer-form-description') as HTMLTextAreaElement).value = offer.description;
    (document.getElementById('offer-form-btn') as HTMLInputElement).value = offer.button_text;
    (document.getElementById('offer-form-status') as HTMLSelectElement).value = String(offer.active);
    (document.getElementById('offer-form-start') as HTMLInputElement).value = offer.start_date;
    (document.getElementById('offer-form-end') as HTMLInputElement).value = offer.end_date;

    document.getElementById('offer-modal-title')!.innerText = 'EDIT PROMO CAMPAIGN';
    document.getElementById('offer-modal')!.classList.remove('hidden');
  }

  editProgram(id: number) {
    const item = this.programs.find(p => p.id === id);
    if (!item) return;
    document.getElementById('program-form-id')!.setAttribute('value', String(item.id));
    (document.getElementById('program-form-title') as HTMLInputElement).value = item.title;
    (document.getElementById('program-form-desc') as HTMLTextAreaElement).value = item.description;
    (document.getElementById('program-form-image') as HTMLInputElement).value = item.image_url;
    document.getElementById('program-modal')!.classList.remove('hidden');
  }

  editTrainer(id: number) {
    const item = this.trainers.find(t => t.id === id);
    if (!item) return;
    document.getElementById('trainer-form-id')!.setAttribute('value', String(item.id));
    (document.getElementById('trainer-form-name') as HTMLInputElement).value = item.name;
    (document.getElementById('trainer-form-exp') as HTMLInputElement).value = item.experience;
    (document.getElementById('trainer-form-certs') as HTMLInputElement).value = item.certifications;
    (document.getElementById('trainer-form-image') as HTMLInputElement).value = item.image_url;
    (document.getElementById('trainer-form-insta') as HTMLInputElement).value = item.insta_url || '';
    (document.getElementById('trainer-form-twit') as HTMLInputElement).value = item.twit_url || '';
    document.getElementById('trainer-modal')!.classList.remove('hidden');
  }

  editFaq(id: number) {
    const item = this.faq.find(f => f.id === id);
    if (!item) return;
    document.getElementById('faq-form-id')!.setAttribute('value', String(item.id));
    (document.getElementById('faq-form-question') as HTMLInputElement).value = item.question;
    (document.getElementById('faq-form-answer') as HTMLTextAreaElement).value = item.answer;
    document.getElementById('faq-modal')!.classList.remove('hidden');
  }

  editTestimonial(id: number) {
    const item = this.testimonials.find(t => t.id === id);
    if (!item) return;
    document.getElementById('testimonial-form-id')!.setAttribute('value', String(item.id));
    (document.getElementById('test-form-name') as HTMLInputElement).value = item.name;
    (document.getElementById('test-form-role') as HTMLInputElement).value = item.role;
    (document.getElementById('test-form-rating') as HTMLInputElement).value = String(item.rating);
    (document.getElementById('test-form-image') as HTMLInputElement).value = item.image_url || '';
    (document.getElementById('test-form-text') as HTMLTextAreaElement).value = item.text;
    document.getElementById('testimonial-modal')!.classList.remove('hidden');
  }

  editGallery(id: number) {
    const item = this.gallery.find(g => g.id === id);
    if (!item) return;
    document.getElementById('gallery-form-id')!.setAttribute('value', String(item.id));
    (document.getElementById('gallery-form-title') as HTMLInputElement).value = item.title;
    (document.getElementById('gallery-form-category') as HTMLInputElement).value = item.category;
    (document.getElementById('gallery-form-image') as HTMLInputElement).value = item.image_url;
    document.getElementById('gallery-modal')!.classList.remove('hidden');
  }

  editMembership(id: number) {
    const item = this.plans.find(p => p.id === id);
    if (!item) return;
    const newPrice = prompt(`Enter new price for ${item.name} plan (including currency symbol):`, item.price);
    if (newPrice !== null && newPrice.trim() !== '') {
      this.saveContentItem('membership_plans', item.id, { price: newPrice.trim() });
    }
  }

  // Deletions
  deleteProgram(id: number) { this.deleteContentItem('programs', id); }
  deleteTrainer(id: number) { this.deleteContentItem('trainers', id); }
  deleteFaq(id: number) { this.deleteContentItem('faq', id); }
  deleteTestimonial(id: number) { this.deleteContentItem('testimonials', id); }
  deleteGallery(id: number) { this.deleteContentItem('gallery', id); }

  // Marquee announcement update
  async saveAnnouncement(text: string) {
    this.announcement = text;
    localStorage.setItem('apex_athletics_announcement', text);
    
    if (isUsingSupabase && supabase) {
      await supabase.from('settings').upsert({ key: 'announcement', value: text });
    }

    this.renderAnnouncementBar();
    alert('Marquee announcement updated and live on home header!');
  }
}

// Instantiate global controller singleton
const app = new AppController();
(window as any).app = app;

// ==========================================
// 5. INTERACTIVE COMPONENT BEHAVIORS
// ==========================================

// FAQ Accordion Toggle
function toggleFaqAccordion(id: number) {
  const ans = document.getElementById(`faq-ans-${id}`);
  const icon = document.getElementById(`faq-icon-${id}`);
  
  if (ans && icon) {
    const isHidden = ans.classList.contains('hidden');
    
    // Close all first for a clean accordion flow
    document.querySelectorAll('[id^="faq-ans-"]').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('[id^="faq-icon-"]').forEach(el => el.classList.remove('rotate-180'));
    
    if (isHidden) {
      ans.classList.remove('hidden');
      icon.classList.add('rotate-180');
    }
  }
}
(window as any).toggleFaqAccordion = toggleFaqAccordion;

// BMI Calculator State & Execution
let isMetricBmi = true;

const metricBtn = document.getElementById('bmi-metric-btn');
const imperialBtn = document.getElementById('bmi-imperial-btn');
const metricInputs = document.getElementById('bmi-metric-inputs');
const imperialInputs = document.getElementById('bmi-imperial-inputs');
const calcBmiBtn = document.getElementById('bmi-calc-btn');

const resultCard = document.getElementById('bmi-result-card');
const bmiValText = document.getElementById('bmi-val-text');
const bmiCategoryBadge = document.getElementById('bmi-category-badge');
const bmiAdviceText = document.getElementById('bmi-advice-text');

if (metricBtn && imperialBtn && metricInputs && imperialInputs) {
  metricBtn.addEventListener('click', () => {
    isMetricBmi = true;
    metricBtn.className = 'flex-1 text-center py-2 text-xs font-bold rounded-md bg-brand text-black transition-all';
    imperialBtn.className = 'flex-1 text-center py-2 text-xs font-bold rounded-md text-neutral-400 hover:text-white transition-all';
    metricInputs.classList.remove('hidden');
    imperialInputs.classList.add('hidden');
  });

  imperialBtn.addEventListener('click', () => {
    isMetricBmi = false;
    imperialBtn.className = 'flex-1 text-center py-2 text-xs font-bold rounded-md bg-brand text-black transition-all';
    metricBtn.className = 'flex-1 text-center py-2 text-xs font-bold rounded-md text-neutral-400 hover:text-white transition-all';
    imperialInputs.classList.remove('hidden');
    metricInputs.classList.add('hidden');
  });
}

if (calcBmiBtn) {
  calcBmiBtn.addEventListener('click', () => {
    let bmiVal = 0;
    
    if (isMetricBmi) {
      const weight = parseFloat((document.getElementById('bmi-weight-metric') as HTMLInputElement)?.value || '0');
      const height = parseFloat((document.getElementById('bmi-height-metric') as HTMLInputElement)?.value || '0') / 100; // convert cm to meters
      
      if (weight > 0 && height > 0) {
        bmiVal = weight / (height * height);
      }
    } else {
      const weight = parseFloat((document.getElementById('bmi-weight-imperial') as HTMLInputElement)?.value || '0');
      const ft = parseFloat((document.getElementById('bmi-height-ft') as HTMLInputElement)?.value || '0');
      const inches = parseFloat((document.getElementById('bmi-height-in') as HTMLInputElement)?.value || '0');
      
      const totalInches = (ft * 12) + inches;
      if (weight > 0 && totalInches > 0) {
        bmiVal = (weight / (totalInches * totalInches)) * 703;
      }
    }

    if (bmiVal > 0) {
      const bmi = parseFloat(bmiVal.toFixed(1));
      if (bmiValText) bmiValText.innerText = String(bmi);
      
      let category = '';
      let badgeClass = '';
      let advice = '';

      if (bmi < 18.5) {
        category = 'UNDERWEIGHT';
        badgeClass = 'bg-blue-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest';
        advice = `Your BMI falls into the underweight category. We highly recommend our <b>Muscle Gain Hypertrophy</b> program paired with a tailored nutritional plan from Master Coach <b>Marcus Vance</b> to build solid lean density and improve metabolic baselines.`;
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = 'HEALTHY WEIGHT';
        badgeClass = 'bg-brand text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest';
        advice = `Incredible body proportions! You are currently in the healthy weight bracket. We recommend our <b>Strength & Conditioning</b> program and our <b>Quarterly Membership</b> plan to optimize joint mobilization and maximum performance thresholds.`;
      } else if (bmi >= 25 && bmi <= 29.9) {
        category = 'OVERWEIGHT';
        badgeClass = 'bg-yellow-500 text-black px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest';
        advice = `Your BMI falls into the overweight bracket. We highly recommend our high-octane <b>Fat Loss Shred</b> or <b>CrossFit Intensity</b> sessions. Working out 3-4 times weekly with CSCS <b>Sarah Jenkins</b> will trigger maximum metabolic adaptation and incinerate calories.`;
      } else {
        category = 'OBESE RANGE';
        badgeClass = 'bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest';
        advice = `Your BMI falls within the obese threshold. Don't worry — we are here to support your journey. We recommend starting with 1-on-1 private kinesiology sessions in our <b>Cardio & Strength Zones</b>. Our medical-backed physical guidance will secure a steady, safe, and powerful adaptation.`;
      }

      if (bmiCategoryBadge) {
        bmiCategoryBadge.innerText = category;
        bmiCategoryBadge.className = badgeClass;
      }
      if (bmiAdviceText) bmiAdviceText.innerHTML = advice;
      
      if (resultCard) resultCard.classList.remove('hidden');
      
      // Smooth scroll to view result card beautifully
      resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      alert('Please enter valid weight and height inputs to compute BMI Index.');
    }
  });
}

// ==========================================
// 5B. GYM ANIMATION THEME (scroll reveals,
//     stat counters, kinetic accents)
// ==========================================

let scrollRevealObserver: IntersectionObserver | null = null;

// Tags a NodeList of elements with reveal classes (once) and hands them to the observer.
function tagRevealGroup(selector: string, variant: 'reveal' | 'reveal-left' | 'reveal-right' | 'reveal-scale' = 'reveal', staggered = true) {
  document.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
    if (el.dataset.revealTagged === 'true') return;
    el.dataset.revealTagged = 'true';
    el.classList.add(variant);
    if (staggered) {
      const delayIndex = Math.min((i % 6) + 1, 6);
      el.classList.add(`reveal-delay-${delayIndex}`);
    }
    scrollRevealObserver?.observe(el);
  });
}

function initScrollRevealAnimations() {
  if (!scrollRevealObserver) {
    scrollRevealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          scrollRevealObserver?.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  }

  // Hero content powers in on first load, left visual glides in from the right
  tagRevealGroup('#hero-offer-badge, #hero h1, #hero .lg\\:col-span-7 > p, #hero .lg\\:col-span-7 > div.flex, #hero .lg\\:col-span-7 > div.grid', 'reveal');
  tagRevealGroup('#hero .lg\\:col-span-5 > div', 'reveal-right', false);

  // Section headers glide up as they enter the viewport
  tagRevealGroup('section .max-w-3xl.mx-auto.space-y-4, section .max-w-3xl.mx-auto.text-center', 'reveal', false);

  // Card grids across the site — staggered rise
  tagRevealGroup('#about .grid > div');
  tagRevealGroup('#facilities .grid > div');
  tagRevealGroup('#programs-container > div');
  tagRevealGroup('#trainers-container > div');
  tagRevealGroup('#gallery-container > div', 'reveal-scale');
  tagRevealGroup('#plans-container > div');
  tagRevealGroup('#testimonials-container > div', 'reveal-left');
  tagRevealGroup('#faq-container > div');
}

// Animated count-up for the hero statistics (members, coaches, years, equipment)
function initStatCounters() {
  const statIds = ['stat-members', 'stat-trainers', 'stat-years', 'stat-equipment'];
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      counterObserver.unobserve(el);

      const raw = el.textContent || '0';
      const match = raw.match(/^([\d,]+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1].replace(/,/g, ''), 10);
      const suffix = match[2] || '';
      const duration = 1400;
      const start = performance.now();

      function tick(now: number) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        const current = Math.round(target * eased);
        el.textContent = `${current.toLocaleString()}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${target.toLocaleString()}${suffix}`;
          el.classList.add('count-pop');
        }
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });

  statIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) counterObserver.observe(el);
  });
}

// One-time kinetic accents: energy-glow CTAs, pulsing live dots, kinetic nav underlines
function initKineticAccents() {
  document.querySelectorAll<HTMLElement>('a[href="#lead-form"]').forEach((el) => {
    el.classList.add('animate-energy-glow');
  });

  document.querySelectorAll<HTMLElement>('.animate-pulse.bg-\\[\\#ff4e20\\], .animate-pulse.bg-brand').forEach((el) => {
    el.classList.add('pulse-ring');
  });

  document.querySelectorAll<HTMLElement>('header nav a, #mobile-nav a').forEach((el) => {
    el.classList.add('kinetic-underline');
  });

  document.querySelectorAll<HTMLElement>('#hero i[data-lucide="arrow-right"]').forEach((el) => {
    el.classList.add('kinetic-jitter');
  });

  const heroVisual = document.querySelector<HTMLElement>('#hero .lg\\:col-span-5 .relative.w-full.max-w-md');
  if (heroVisual) heroVisual.classList.add('animate-float');
}

function initGymAnimationTheme() {
  initScrollRevealAnimations();
  initStatCounters();
  initKineticAccents();
}

// ==========================================
// 6. ROUTER (HASH CHANGED CONTROLLERS)
// ==========================================

const homeView = document.getElementById('home-view');
const adminView = document.getElementById('admin-view');
const mainHeader = document.getElementById('main-header');

// Direct Hash Change Listener
function handleNavigationRouter() {
  const hash = window.location.hash || '#hero';

  if (hash.startsWith('#/admin')) {
    // Show admin view, hide homepage, hide announcement marquee
    if (homeView) homeView.classList.add('hidden');
    if (adminView) adminView.classList.remove('hidden');
    
    // Check if admin is authorized in localStorage
    const isAuthorized = localStorage.getItem('apex_admin_auth_success') === 'true';
    const loginFormCard = document.getElementById('admin-login-card');
    const dashboardContent = document.getElementById('admin-dashboard-content');

    if (isAuthorized) {
      if (loginFormCard) loginFormCard.classList.add('hidden');
      if (dashboardContent) dashboardContent.classList.remove('hidden');
      // Trigger leads sync from Supabase if we have a live connection
      app.fetchLeadsFromSupabase().then(() => app.updateAdminDashboardUI());
    } else {
      if (loginFormCard) loginFormCard.classList.remove('hidden');
      if (dashboardContent) dashboardContent.classList.add('hidden');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  } else {
    // Show public view, hide admin view
    if (homeView) homeView.classList.remove('hidden');
    if (adminView) adminView.classList.add('hidden');
  }
}

window.addEventListener('hashchange', handleNavigationRouter);
window.addEventListener('DOMContentLoaded', handleNavigationRouter);

// Mobile Responsive Navigation Menu Drawer
const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
const mobileNavDrawer = document.getElementById('mobile-nav');

if (mobileToggleBtn && mobileNavDrawer) {
  mobileToggleBtn.addEventListener('click', () => {
    mobileNavDrawer.classList.toggle('hidden');
  });

  // Close when clicking nav anchors
  mobileNavDrawer.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', () => {
      mobileNavDrawer.classList.add('hidden');
    });
  });
}

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (backToTopBtn) {
    if (window.scrollY > 600) {
      backToTopBtn.classList.remove('hidden');
      // Adding brief classes for smooth scale triggers
      setTimeout(() => {
        backToTopBtn.classList.remove('scale-0');
        backToTopBtn.classList.add('scale-100');
      }, 50);
    } else {
      backToTopBtn.classList.remove('scale-100');
      backToTopBtn.classList.add('scale-0');
      setTimeout(() => {
        if (backToTopBtn.classList.contains('scale-0')) {
          backToTopBtn.classList.add('hidden');
        }
      }, 300);
    }
  }
});

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================
// 7. FORM SUBMISSIONS
// ==========================================

// GET STARTED LEADS FORM
const leadsForm = document.getElementById('gym-leads-form') as HTMLFormElement;
if (leadsForm) {
  leadsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = (document.getElementById('lead-name') as HTMLInputElement).value.trim();
    const gender = (document.getElementById('lead-gender') as HTMLSelectElement).value;
    const mobile = (document.getElementById('lead-mobile') as HTMLInputElement).value.trim();
    const location = (document.getElementById('lead-location') as HTMLInputElement).value.trim();
    const fitness_goal = (document.getElementById('lead-goal') as HTMLSelectElement).value;
    const membership_plan = (document.getElementById('lead-plan') as HTMLSelectElement).value;
    const message = (document.getElementById('lead-message') as HTMLTextAreaElement).value.trim();

    // Mobile number basic verification
    if (mobile.length < 7) {
      alert('Please submit a valid master mobile coordinate for verification.');
      return;
    }

    const leadPayload = {
      name,
      gender,
      mobile,
      location,
      fitness_goal,
      membership_plan,
      message: message || null
    };

    try {
      await app.addLead(leadPayload);
      alert(`CONGRATULATIONS ${name.toUpperCase()}! Your VIP 1-Day Pass has been secured. Our fitness coordinator will contact you via WhatsApp shortly to coordinate entry.`);
      leadsForm.reset();
    } catch (err) {
      console.error('Lead addition error', err);
      alert('Failed to register lead parameters. Please retry.');
    }
  });
}

// FREE TRIAL FAST MODAL FORM
const trialForm = document.getElementById('trial-form') as HTMLFormElement;
if (trialForm) {
  trialForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (document.getElementById('trial-name') as HTMLInputElement).value.trim();
    const mobile = (document.getElementById('trial-phone') as HTMLInputElement).value.trim();

    const leadPayload = {
      name,
      gender: 'Male', // defaults
      mobile,
      location: 'Metropolis Core',
      fitness_goal: 'General Fitness',
      membership_plan: '1-Day Trial Pass',
      message: 'complimentary pass booked from quick hero trial dialog box'
    };

    await app.addLead(leadPayload);
    document.getElementById('trial-modal')?.classList.add('hidden');
    alert(`BARCODE CONFIRMED! A dynamic pass has been generated and queued for mobile coordinate ${mobile}. Show this barcode at reception for full entry.`);
    trialForm.reset();
  });
}

// ==========================================
// 8. ADMIN LOGIN & WORKSPACE MANAGEMENT
// ==========================================

// ADMIN PORTAL LOGIN
const adminLoginForm = document.getElementById('admin-login-form') as HTMLFormElement;
if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('admin-email') as HTMLInputElement).value.trim();
    const password = (document.getElementById('admin-password') as HTMLInputElement).value;

    let loginSuccessful = false;

    if (isUsingSupabase && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (!error && data.session) {
        loginSuccessful = true;
      } else {
        console.warn('Supabase Auth failed, checking local credentials as backup check', error);
      }
    }

    // Backup/Fallback: demo credential
    if (!loginSuccessful) {
      if (email === 'admin@apex-athletics.co' && password === 'admin123') {
        loginSuccessful = true;
      }
    }

    if (loginSuccessful) {
      localStorage.setItem('apex_admin_auth_success', 'true');
      document.getElementById('admin-login-card')?.classList.add('hidden');
      document.getElementById('admin-dashboard-content')?.classList.remove('hidden');
      
      // Update leads tables
      await app.fetchLeadsFromSupabase();
      app.updateAdminDashboardUI();
      alert('AUTHORIZED PORTAL: System dashboard online.');
    } else {
      alert('ACCESS DENIED: Administrative password incorrect.');
    }
  });
}

// LOG OUT ACTION
const logoutBtn = document.getElementById('admin-logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    if (isUsingSupabase && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('apex_admin_auth_success');
    document.getElementById('admin-login-card')?.classList.remove('hidden');
    document.getElementById('admin-dashboard-content')?.classList.add('hidden');
    alert('SECURE LOGOUT: Portal session terminated.');
  });
}

// ADMIN PANEL WORKSPACE TABS SWITCHER
const tabButtons = document.querySelectorAll('.admin-tab-btn');
const tabContents = document.querySelectorAll('.admin-tab-content');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.getAttribute('data-tab');
    
    tabButtons.forEach(b => b.classList.remove('active', 'border-brand', 'text-white'));
    tabButtons.forEach(b => b.classList.add('border-transparent', 'text-neutral-400'));
    
    btn.classList.add('active', 'border-brand', 'text-white');
    btn.classList.remove('border-transparent', 'text-neutral-400');
    
    tabContents.forEach(c => c.classList.add('hidden'));
    document.getElementById(`admin-tab-${tabId}-view`)?.classList.remove('hidden');
  });
});

// CONTENT MANAGER SUBTABS SWITCHER
const subtabBtns = document.querySelectorAll('.subtab-btn');
const subtabContents = document.querySelectorAll('.subtab-content');

subtabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const subtabId = btn.getAttribute('data-subtab');
    
    subtabBtns.forEach(b => b.className = 'subtab-btn text-neutral-400 hover:text-white px-4 py-2 rounded-lg');
    btn.className = 'subtab-btn active bg-brand/10 text-brand border border-brand/20 px-4 py-2 rounded-lg';
    
    subtabContents.forEach(c => c.classList.add('hidden'));
    document.getElementById(`subtab-${subtabId}-content`)?.classList.remove('hidden');
  });
});

// MARQUEE ANNOUNCEMENT SUBMIT
const announcementForm = document.getElementById('announcement-manage-form');
if (announcementForm) {
  announcementForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const textVal = (document.getElementById('announcement-input') as HTMLTextAreaElement).value.trim();
    if (textVal) {
      await app.saveAnnouncement(textVal);
    }
  });
}

// CSV EXPORTER FOR DATA SAVES
const exportBtn = document.getElementById('leads-export-csv');
if (exportBtn) {
  exportBtn.addEventListener('click', () => {
    if (app.leads.length === 0) {
      alert('No lead parameters available to export.');
      return;
    }

    const headers = ['ID', 'Date Created', 'Full Name', 'Gender', 'Mobile Number', 'Location', 'Goal', 'Plan Preference', 'Message'];
    const rows = app.leads.map(l => [
      l.id,
      new Date(l.created_at || Date.now()).toISOString(),
      `"${l.name.replace(/"/g, '""')}"`,
      l.gender,
      l.mobile,
      `"${l.location.replace(/"/g, '""')}"`,
      l.fitness_goal,
      l.membership_plan,
      `"${(l.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `APEX_ATHLETICS_LEADS_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

// SQL schema copy-setup helper
const setupBtn = document.getElementById('admin-setup-btn');
const schemaPre = document.getElementById('sql-schema-placeholder');

const sqlSchemaContent = `-- ==============================================================
-- APEX ATHLETICS SUPABASE TABLE INITIALIZATION SCRIPT
-- Copy this block and paste into your Supabase SQL Editor
-- ==============================================================

-- 1. CREATE GYM LEADS PIPELINE
CREATE TABLE IF NOT EXISTS gym_leads (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  gender TEXT NOT NULL,
  mobile TEXT NOT NULL,
  location TEXT NOT NULL,
  fitness_goal TEXT NOT NULL,
  membership_plan TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. CREATE CAMPAIGN PROMOTIONS
CREATE TABLE IF NOT EXISTS offers (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  button_text TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  active BOOLEAN DEFAULT TRUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. CREATE ATHLETIC PROGRAMS
CREATE TABLE IF NOT EXISTS programs (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. CREATE COACHING STAFF
CREATE TABLE IF NOT EXISTS trainers (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  experience TEXT NOT NULL,
  certifications TEXT NOT NULL,
  image_url TEXT NOT NULL,
  insta_url TEXT,
  twit_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. CREATE MEMBERSHIP PLANS
CREATE TABLE IF NOT EXISTS membership_plans (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  price TEXT NOT NULL,
  duration TEXT NOT NULL,
  benefits JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. CREATE COMMUNITY TESTIMONIALS
CREATE TABLE IF NOT EXISTS testimonials (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  rating INT NOT NULL,
  image_url TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. CREATE FAQS
CREATE TABLE IF NOT EXISTS faq (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. CREATE GALLERY PHOTOGRAPHY
CREATE TABLE IF NOT EXISTS gallery (
  id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  image_url TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 9. CREATE GYM CONFIGURATION SETTINGS
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- SEED THE MARQUEE BANNER SETTING
INSERT INTO settings (key, value) 
VALUES ('announcement', '★ APEX ATHLETICS IS NOW OPEN 24/7 FOR ELITE MEMBERS • GET 30% OFF ANNUAL SIGNUPS TODAY • DISCOVER YOUR LIMITLESS POTENTIAL ★') 
ON CONFLICT (key) DO NOTHING;

-- ENABLE ROW LEVEL SECURITY (RLS) FOR STABLE INGRESS PROTECTION
ALTER TABLE gym_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE trainers ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faq ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- CREATE RLS PERMISSIVE INGRESS POLICIES
CREATE POLICY "Public insert leads" ON gym_leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Public select offers" ON offers FOR SELECT USING (true);
CREATE POLICY "Public select trainers" ON trainers FOR SELECT USING (true);
CREATE POLICY "Public select programs" ON programs FOR SELECT USING (true);
CREATE POLICY "Public select membership_plans" ON membership_plans FOR SELECT USING (true);
CREATE POLICY "Public select testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Public select faq" ON faq FOR SELECT USING (true);
CREATE POLICY "Public select gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Public select settings" ON settings FOR SELECT USING (true);

-- CREATE ADMIN AUTHENTICATED CRUD SUPER-BYPASSES
CREATE POLICY "Admin full CRUD on leads" ON gym_leads ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on offers" ON offers ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on trainers" ON trainers ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on programs" ON programs ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on membership_plans" ON membership_plans ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on testimonials" ON testimonials ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on faq" ON faq ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on gallery" ON gallery ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Admin full CRUD on settings" ON settings ALL TO authenticated USING (true) WITH CHECK (true);`;

if (setupBtn && schemaPre) {
  schemaPre.innerText = sqlSchemaContent;
  setupBtn.addEventListener('click', () => {
    document.getElementById('setup-modal')?.classList.remove('hidden');
  });
}

// SUB-FORMS PROCESSORS FOR HOMEPAGE MANAGEMENT
// 1. Promo Offer Form
const adminOfferForm = document.getElementById('admin-offer-form') as HTMLFormElement;
if (adminOfferForm) {
  adminOfferForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('offer-form-id')!.getAttribute('value');
    const title = (document.getElementById('offer-form-title') as HTMLInputElement).value.trim();
    const description = (document.getElementById('offer-form-description') as HTMLTextAreaElement).value.trim();
    const button_text = (document.getElementById('offer-form-btn') as HTMLInputElement).value.trim();
    const active = (document.getElementById('offer-form-status') as HTMLSelectElement).value === 'true';
    const start_date = (document.getElementById('offer-form-start') as HTMLInputElement).value;
    const end_date = (document.getElementById('offer-form-end') as HTMLInputElement).value;

    const payload: any = { title, description, button_text, active, start_date, end_date };
    if (id) payload.id = Number(id);

    await app.saveOffer(payload);
    document.getElementById('offer-modal')?.classList.add('hidden');
    adminOfferForm.reset();
    alert('Promo Campaign parameters successfully compiled!');
  });
}

// 2. Program Form
const adminProgramForm = document.getElementById('admin-program-form') as HTMLFormElement;
if (adminProgramForm) {
  adminProgramForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = document.getElementById('program-form-id')!.getAttribute('value');
    const title = (document.getElementById('program-form-title') as HTMLInputElement).value.trim();
    const description = (document.getElementById('program-form-desc') as HTMLTextAreaElement).value.trim();
    const image_url = (document.getElementById('program-form-image') as HTMLInputElement).value.trim();

    const id = idVal ? Number(idVal) : null;
    await app.saveContentItem('programs', id, { title, description, image_url });
    document.getElementById('program-modal')?.classList.add('hidden');
    adminProgramForm.reset();
  });
}

// 3. Trainer Form
const adminTrainerForm = document.getElementById('admin-trainer-form') as HTMLFormElement;
if (adminTrainerForm) {
  adminTrainerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = document.getElementById('trainer-form-id')!.getAttribute('value');
    const name = (document.getElementById('trainer-form-name') as HTMLInputElement).value.trim();
    const experience = (document.getElementById('trainer-form-exp') as HTMLInputElement).value.trim();
    const certifications = (document.getElementById('trainer-form-certs') as HTMLInputElement).value.trim();
    const image_url = (document.getElementById('trainer-form-image') as HTMLInputElement).value.trim();
    const insta_url = (document.getElementById('trainer-form-insta') as HTMLInputElement).value.trim();
    const twit_url = (document.getElementById('trainer-form-twit') as HTMLInputElement).value.trim();

    const id = idVal ? Number(idVal) : null;
    await app.saveContentItem('trainers', id, { 
      name, experience, certifications, image_url, 
      insta_url: insta_url || null, twit_url: twit_url || null 
    });
    document.getElementById('trainer-modal')?.classList.add('hidden');
    adminTrainerForm.reset();
  });
}

// 4. FAQ Form
const adminFaqForm = document.getElementById('admin-faq-form') as HTMLFormElement;
if (adminFaqForm) {
  adminFaqForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = document.getElementById('faq-form-id')!.getAttribute('value');
    const question = (document.getElementById('faq-form-question') as HTMLInputElement).value.trim();
    const answer = (document.getElementById('faq-form-answer') as HTMLTextAreaElement).value.trim();

    const id = idVal ? Number(idVal) : null;
    await app.saveContentItem('faq', id, { question, answer });
    document.getElementById('faq-modal')?.classList.add('hidden');
    adminFaqForm.reset();
  });
}

// 5. Testimonial Form
const adminTestimonialForm = document.getElementById('admin-testimonial-form') as HTMLFormElement;
if (adminTestimonialForm) {
  adminTestimonialForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = document.getElementById('testimonial-form-id')!.getAttribute('value');
    const name = (document.getElementById('test-form-name') as HTMLInputElement).value.trim();
    const role = (document.getElementById('test-form-role') as HTMLInputElement).value.trim();
    const rating = Number((document.getElementById('test-form-rating') as HTMLInputElement).value);
    const image_url = (document.getElementById('test-form-image') as HTMLInputElement).value.trim();
    const text = (document.getElementById('test-form-text') as HTMLTextAreaElement).value.trim();

    const id = idVal ? Number(idVal) : null;
    await app.saveContentItem('testimonials', id, { name, role, rating, image_url: image_url || null, text });
    document.getElementById('testimonial-modal')?.classList.add('hidden');
    adminTestimonialForm.reset();
  });
}

// 6. Gallery Form
const adminGalleryForm = document.getElementById('admin-gallery-form') as HTMLFormElement;
if (adminGalleryForm) {
  adminGalleryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idVal = document.getElementById('gallery-form-id')!.getAttribute('value');
    const title = (document.getElementById('gallery-form-title') as HTMLInputElement).value.trim();
    const category = (document.getElementById('gallery-form-category') as HTMLInputElement).value.trim();
    const image_url = (document.getElementById('gallery-form-image') as HTMLInputElement).value.trim();

    const id = idVal ? Number(idVal) : null;
    await app.saveContentItem('gallery', id, { title, category, image_url });
    document.getElementById('gallery-modal')?.classList.add('hidden');
    adminGalleryForm.reset();
  });
}

// Initialize announcement input field value on form render
setTimeout(() => {
  const annInput = document.getElementById('announcement-input') as HTMLTextAreaElement;
  if (annInput) annInput.value = app.announcement;
}, 1000);
