import React, { useState, useMemo } from 'react';
import {
  Globe,
  MapPin,
  Search,
  Filter,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Bookmark,
  BookmarkCheck,
  X,
  Plus,
  Minus,
  RotateCcw,
  CheckCircle2,
  Calendar,
  DollarSign,
  Building2,
  Info,
  Layers,
  ArrowRight,
  Compass,
  GraduationCap,
  FlaskConical,
  Rocket,
  Trophy,
  Briefcase,
  HeartHandshake,
  Check
} from 'lucide-react';
import {
  MapCategory,
  MapOpportunityItem,
  MapLocationHub,
  NavigationTab
} from '../types';
import {
  MAP_CATEGORIES_CONFIG,
  MAP_LOCATIONS,
  DEMO_MAP_OPPORTUNITIES
} from '../data/mapOpportunitiesData';

interface GlobalOpportunityMapProps {
  setActiveTab?: (tab: NavigationTab) => void;
}

export const GlobalOpportunityMap: React.FC<GlobalOpportunityMapProps> = ({ setActiveTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<MapCategory | 'ALL'>('ALL');
  const [selectedLocationId, setSelectedLocationId] = useState<string>('loc-sf');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});
  const [selectedOppModal, setSelectedOppModal] = useState<MapOpportunityItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [regionFilter, setRegionFilter] = useState<string>('ALL');

  // Filter opportunities based on category, region, and search query
  const filteredOpportunities = useMemo(() => {
    return DEMO_MAP_OPPORTUNITIES.filter(opp => {
      // Category filter
      if (selectedCategory !== 'ALL' && opp.category !== selectedCategory) {
        return false;
      }

      // Find location hub
      const hub = MAP_LOCATIONS.find(l => l.name === opp.locationName || opp.locationName.includes(l.name.split(' ')[0]));

      // Region filter
      if (regionFilter !== 'ALL' && hub && hub.region !== regionFilter) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = opp.title.toLowerCase().includes(q);
        const matchesOrg = opp.organization.toLowerCase().includes(q);
        const matchesLoc = opp.locationName.toLowerCase().includes(q);
        const matchesCountry = opp.country.toLowerCase().includes(q);
        const matchesTags = opp.tags.some(t => t.toLowerCase().includes(q));
        const matchesCategory = opp.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesOrg && !matchesLoc && !matchesCountry && !matchesTags && !matchesCategory) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, regionFilter, searchQuery]);

  // Selected Location Hub
  const selectedHub = useMemo(() => {
    return MAP_LOCATIONS.find(loc => loc.id === selectedLocationId) || MAP_LOCATIONS[0];
  }, [selectedLocationId]);

  // Opportunities belonging to the currently selected location hub
  const selectedLocationOpportunities = useMemo(() => {
    return filteredOpportunities.filter(opp => {
      if (selectedHub.id === 'loc-remote') {
        return opp.locationName.includes('Remote') || opp.country === 'Worldwide';
      }
      return opp.locationName === selectedHub.name || opp.country === selectedHub.country || opp.locationName.toLowerCase().includes(selectedHub.name.split(' ')[0].toLowerCase());
    });
  }, [filteredOpportunities, selectedHub]);

  // Location counts map for pins
  const locationCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    MAP_LOCATIONS.forEach(loc => {
      const count = filteredOpportunities.filter(opp => {
        if (loc.id === 'loc-remote') {
          return opp.locationName.includes('Remote') || opp.country === 'Worldwide';
        }
        return opp.locationName === loc.name || opp.country === loc.country || opp.locationName.toLowerCase().includes(loc.name.split(' ')[0].toLowerCase());
      }).length;
      counts[loc.id] = count;
    });
    return counts;
  }, [filteredOpportunities]);

  const toggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarkedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderCategoryIcon = (category: MapCategory) => {
    switch (category) {
      case 'Universities': return <GraduationCap className="w-3.5 h-3.5" />;
      case 'Research': return <FlaskConical className="w-3.5 h-3.5" />;
      case 'Startups': return <Rocket className="w-3.5 h-3.5" />;
      case 'Competitions': return <Trophy className="w-3.5 h-3.5" />;
      case 'Internships': return <Briefcase className="w-3.5 h-3.5" />;
      case 'Social Impact': return <HeartHandshake className="w-3.5 h-3.5" />;
      case 'Scholarships': return <DollarSign className="w-3.5 h-3.5" />;
      default: return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  const getCategoryBadgeClass = (category: MapCategory) => {
    const found = MAP_CATEGORIES_CONFIG.find(c => c.id === category);
    return found ? `${found.badgeBg} ${found.borderClass}` : 'bg-gray-800 text-gray-300 border-gray-700';
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* HEADER SECTION */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#0F1722] via-[#0B1018] to-[#070A0F] border border-cyan-500/30 p-6 sm:p-10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/10">
                <Globe className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono text-cyan-400 tracking-widest uppercase bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                    INTERACTIVE RADAR MAP
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    {filteredOpportunities.length} GLOBAL OPPORTUNITIES
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
                  Global Opportunity Map
                </h1>
              </div>
            </div>

            {/* QUICK REGION FILTER DROPDOWN */}
            <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 text-xs text-gray-300 font-medium">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Region View:</span>
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="bg-[#121B27] border border-cyan-500/30 text-cyan-300 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-cyan-400 font-bold"
              >
                <option value="ALL">🌍 Worldwide (All Regions)</option>
                <option value="North America">🌎 North America</option>
                <option value="Europe">🇪🇺 Europe</option>
                <option value="Asia-Pacific">🌏 Asia-Pacific</option>
                <option value="Latin America">💃 Latin America</option>
                <option value="Africa">🌍 Africa</option>
                <option value="Global Remote">💻 Global Remote</option>
              </select>
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-300 max-w-3xl leading-relaxed">
            Explore curated global academic hubs, research labs, venture accelerators, hackathons, and scholarship programs on an interactive geographical radar.
          </p>

          {/* CLEAR MVP DEMO DATA DISCLAIMER NOTICE */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-start gap-3 shadow-inner">
            <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-amber-300 uppercase tracking-wider block font-mono">
                DEMO DATA MVP NOTICE
              </span>
              <p className="text-gray-300 leading-snug">
                This interactive map presents curated benchmark demo data across key global hubs for platform evaluation. <strong className="text-amber-200">It does not imply or represent all real global opportunities.</strong> Live API pipeline adapters can be attached for verified real-time feeds.
              </p>
            </div>
          </div>

          {/* CATEGORY FILTER TOOLBAR (Exact 7 categories requested) */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-cyan-400" />
                <span>Filter Opportunity Categories:</span>
              </div>
              <span className="text-cyan-400 font-mono text-[11px]">
                Showing {filteredOpportunities.length} opportunities
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedCategory('ALL')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  selectedCategory === 'ALL'
                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                }`}
              >
                <span>🌟 All Categories</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedCategory === 'ALL' ? 'bg-black/20 text-black' : 'bg-gray-800 text-gray-300'}`}>
                  {DEMO_MAP_OPPORTUNITIES.length}
                </span>
              </button>

              {MAP_CATEGORIES_CONFIG.map(cat => {
                const count = DEMO_MAP_OPPORTUNITIES.filter(o => o.category === cat.id).length;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                      isSelected
                        ? `${cat.badgeBg} border-cyan-400 text-white shadow-md`
                        : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.label}</span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/40 text-gray-300">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="relative pt-1">
            <Search className="w-4 h-4 text-cyan-400 absolute left-4 top-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search map opportunities by keyword, university, country, or tag (e.g. 'Oxford', 'Quantum', 'Stanford', 'Scholarship')..."
              className="w-full bg-[#131B26]/90 border border-cyan-500/30 rounded-2xl py-3.5 pl-11 pr-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-4 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MAP CANVAS AND DETAILS SPLIT VIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT / TOP: VISUAL MAP CANVAS (7 COLS) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl bg-[#090D14] border border-cyan-500/30 overflow-hidden shadow-2xl min-h-[480px] flex flex-col justify-between">
            
            {/* MAP OVERLAY CONTROLS TOP BAR */}
            <div className="p-4 bg-gradient-to-b from-[#0D1420] to-transparent flex items-center justify-between gap-2 z-20">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-widest">
                  GEOGRAPHIC RADAR CANVAS
                </span>
              </div>

              {/* ZOOM CONTROLS */}
              <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md p-1 rounded-xl border border-white/10">
                <button
                  onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2))}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white"
                  title="Zoom In"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white"
                  title="Zoom Out"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(1)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white"
                  title="Reset Map Zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* SVG WORLD MAP VECTOR CONTAINER */}
            <div className="relative w-full h-[400px] overflow-hidden flex items-center justify-center p-4">
              <div
                className="relative w-full h-full transition-transform duration-300 ease-out flex items-center justify-center"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                {/* SVG WORLD MAP CONTOURS */}
                <svg
                  viewBox="0 0 1000 500"
                  className="w-full h-full object-contain opacity-80"
                  style={{ filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.15))' }}
                >
                  <defs>
                    <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#090d14" stopOpacity="0" />
                    </radialGradient>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    </pattern>
                  </defs>

                  {/* BACKGROUND GRID */}
                  <rect width="1000" height="500" fill="url(#grid)" />
                  <rect width="1000" height="500" fill="url(#mapGlow)" />

                  {/* LATITUDE / LONGITUDE REFERENCE EQUATOR & TROPICS */}
                  <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(6, 182, 212, 0.2)" strokeDasharray="4,4" strokeWidth="1" />
                  <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(6, 182, 212, 0.15)" strokeDasharray="4,4" strokeWidth="1" />

                  {/* SIMPLIFIED STYLIZED CONTINENT POLYGONS */}
                  {/* NORTH AMERICA */}
                  <path
                    d="M 120,80 L 260,80 L 320,180 L 220,240 L 160,200 L 120,130 Z"
                    fill="#15202E"
                    stroke="#1E2E42"
                    strokeWidth="1.5"
                  />
                  {/* SOUTH AMERICA */}
                  <path
                    d="M 280,260 L 380,270 L 350,420 L 300,440 L 260,330 Z"
                    fill="#131B26"
                    stroke="#1C2838"
                    strokeWidth="1.5"
                  />
                  {/* EUROPE */}
                  <path
                    d="M 460,90 L 590,90 L 600,180 L 510,190 L 460,150 Z"
                    fill="#182433"
                    stroke="#22344A"
                    strokeWidth="1.5"
                  />
                  {/* AFRICA */}
                  <path
                    d="M 470,200 L 610,200 L 620,360 L 540,410 L 480,310 Z"
                    fill="#141E2B"
                    stroke="#1E2C3D"
                    strokeWidth="1.5"
                  />
                  {/* ASIA */}
                  <path
                    d="M 600,70 L 920,70 L 900,260 L 720,280 L 600,180 Z"
                    fill="#162230"
                    stroke="#203045"
                    strokeWidth="1.5"
                  />
                  {/* AUSTRALIA / OCEANIA */}
                  <path
                    d="M 820,330 L 940,330 L 930,440 L 820,430 Z"
                    fill="#121A24"
                    stroke="#1B2636"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* INTERACTIVE LOCATION PINS OVERLAY */}
                {MAP_LOCATIONS.map((loc) => {
                  const isSelected = selectedLocationId === loc.id;
                  const count = locationCounts[loc.id] || 0;

                  return (
                    <div
                      key={loc.id}
                      onClick={() => setSelectedLocationId(loc.id)}
                      style={{
                        left: `${loc.coordinates.x}%`,
                        top: `${loc.coordinates.y}%`
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 group"
                    >
                      {/* PULSING RADAR HALO IF SELECTED */}
                      {isSelected && (
                        <span className="absolute -inset-3 rounded-full bg-cyan-400/20 animate-ping pointer-events-none" />
                      )}

                      {/* PIN BUTTON */}
                      <div
                        className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-full border shadow-xl transition-all ${
                          isSelected
                            ? 'bg-cyan-500 text-black border-white scale-110 font-bold z-40 shadow-cyan-500/40'
                            : count > 0
                            ? 'bg-[#121B28] hover:bg-cyan-950 text-cyan-300 border-cyan-500/50 hover:border-cyan-400'
                            : 'bg-gray-900/80 text-gray-500 border-gray-800'
                        }`}
                      >
                        <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : 'text-cyan-400'}`} />
                        <span className="text-[11px] font-mono whitespace-nowrap hidden sm:inline">
                          {loc.name.split(' ')[0]}
                        </span>
                        <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                          isSelected ? 'bg-black text-white' : 'bg-cyan-500/20 text-cyan-300'
                        }`}>
                          {count}
                        </span>
                      </div>

                      {/* HOVER TOOLTIP POPUP */}
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:flex flex-col items-center z-50 pointer-events-none">
                        <div className="p-2.5 rounded-xl bg-[#0F1722] border border-cyan-500/40 text-white text-xs shadow-2xl whitespace-nowrap space-y-1">
                          <div className="font-bold text-cyan-300">{loc.name}</div>
                          <div className="text-[10px] text-gray-400 flex items-center gap-1">
                            <span>{loc.country}</span> • <span className="text-amber-300">{count} opportunities</span>
                          </div>
                        </div>
                        <div className="w-2 h-2 bg-[#0F1722] border-r border-b border-cyan-500/40 rotate-45 -mt-1" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BOTTOM LOCATION QUICK SELECTOR RIBBON */}
            <div className="p-4 bg-[#0A0E15] border-t border-cyan-500/20 space-y-2 z-20">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                <span>QUICK HUB SELECTOR:</span>
                <span className="text-cyan-400">
                  {selectedHub.name} ({locationCounts[selectedHub.id] || 0} items)
                </span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {MAP_LOCATIONS.map(loc => {
                  const isSel = selectedLocationId === loc.id;
                  const cnt = locationCounts[loc.id] || 0;
                  return (
                    <button
                      key={loc.id}
                      onClick={() => setSelectedLocationId(loc.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                        isSel
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 font-bold'
                          : 'bg-white/5 hover:bg-white/10 text-gray-400 border border-white/5'
                      }`}
                    >
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      <span>{loc.name.split(' ')[0]}</span>
                      <span className="text-[10px] opacity-75 font-mono">({cnt})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT / BOTTOM: SELECTED LOCATION OPPORTUNITY CARDS (5 COLS) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* SELECTED LOCATION HEADER CARD */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#121A26] to-[#0A0F17] border border-cyan-500/40 space-y-3 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                {selectedHub.region} • {selectedHub.country}
              </span>
              <span className="text-xs font-mono text-gray-400">
                LAT: {selectedHub.coordinates.lat}° | LNG: {selectedHub.coordinates.lng}°
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400 shrink-0" />
              <span>{selectedHub.name}</span>
            </h2>

            <p className="text-xs text-gray-300 leading-relaxed">
              {selectedHub.description}
            </p>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs text-gray-300">
              <span>Matching Opportunities in Hub:</span>
              <span className="font-bold text-cyan-300 text-sm font-mono">
                {selectedLocationOpportunities.length} Available
              </span>
            </div>
          </div>

          {/* OPPORTUNITY CARDS LIST FOR SELECTED LOCATION */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
            {selectedLocationOpportunities.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#0E141D] border border-gray-800 text-center space-y-3">
                <Compass className="w-8 h-8 text-gray-600 mx-auto" />
                <h4 className="text-sm font-bold text-white">No Matching Opportunities Found</h4>
                <p className="text-xs text-gray-400">
                  Try switching the category filter or choosing a different global hub.
                </p>
                <button
                  onClick={() => { setSelectedCategory('ALL'); setSearchQuery(''); }}
                  className="px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold hover:bg-cyan-500 hover:text-black transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              selectedLocationOpportunities.map((opp) => (
                <div
                  key={opp.id}
                  onClick={() => setSelectedOppModal(opp)}
                  className="p-5 rounded-2xl bg-[#0F1622] border border-gray-800 hover:border-cyan-500/40 transition-all space-y-3 cursor-pointer group hover:shadow-xl relative"
                >
                  {/* TOP CARD BADGES */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border flex items-center gap-1.5 ${getCategoryBadgeClass(opp.category)}`}>
                        {renderCategoryIcon(opp.category)}
                        <span>{opp.categoryEmoji} {opp.category}</span>
                      </span>
                    </div>

                    {/* ALWAYS CLEARLY LABELED DEMO DATA BADGE */}
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      DEMO DATA
                    </span>
                  </div>

                  {/* TITLE & ORG */}
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                      {opp.title}
                    </h3>
                    <div className="text-xs text-gray-400 flex items-center gap-1.5 mt-1">
                      <Building2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{opp.organization}</span>
                    </div>
                  </div>

                  {/* STIPEND / FUNDING HIGHLIGHT */}
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-semibold flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{opp.fundingOrPrize}</span>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                    {opp.description}
                  </p>

                  {/* CARD FOOTER */}
                  <div className="pt-2 border-t border-gray-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 text-gray-400 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>Deadline: {opp.deadline}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => toggleBookmark(opp.id, e)}
                        className={`p-1.5 rounded-lg border text-xs transition-all ${
                          bookmarkedIds[opp.id]
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            : 'bg-white/5 text-gray-400 border-white/10 hover:text-white'
                        }`}
                        title="Bookmark Opportunity"
                      >
                        {bookmarkedIds[opp.id] ? <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" /> : <Bookmark className="w-3.5 h-3.5" />}
                      </button>

                      <button className="px-3 py-1.5 rounded-xl bg-cyan-500/20 group-hover:bg-cyan-500 text-cyan-300 group-hover:text-black font-bold text-xs transition-all flex items-center gap-1">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

      </div>

      {/* FULL OPPORTUNITY DETAIL MODAL */}
      {selectedOppModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#0F1622] border border-cyan-500/40 p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedOppModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* MODAL HEADER */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getCategoryBadgeClass(selectedOppModal.category)}`}>
                  {renderCategoryIcon(selectedOppModal.category)}
                  <span>{selectedOppModal.categoryEmoji} {selectedOppModal.category}</span>
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  DEMO BENCHMARK DATA
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                {selectedOppModal.title}
              </h2>

              <div className="text-xs text-gray-300 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold text-white">{selectedOppModal.organization}</span>
                <span>•</span>
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{selectedOppModal.locationName} ({selectedOppModal.country})</span>
              </div>
            </div>

            {/* FUNDING BANNER */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-[#12221B] border border-emerald-500/40 space-y-1">
              <span className="text-[10px] font-bold font-mono text-emerald-400 uppercase tracking-widest block">
                FUNDING / STIPEND / PRIZE PACKAGE
              </span>
              <p className="text-sm font-bold text-white">{selectedOppModal.fundingOrPrize}</p>
            </div>

            {/* DESCRIPTION & ELIGIBILITY */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
                Overview & Description
              </h4>
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                {selectedOppModal.description}
              </p>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block font-mono">
                  ELIGIBILITY CRITERIA:
                </span>
                <p className="text-xs text-gray-300">{selectedOppModal.eligibility}</p>
              </div>
            </div>

            {/* REQUIREMENTS CHECKLIST */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
                Key Requirements:
              </h4>
              <ul className="space-y-2">
                {selectedOppModal.requirements.map((req, idx) => (
                  <li key={idx} className="text-xs text-gray-300 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* TAGS */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-gray-800">
              <span className="text-xs text-gray-400 font-mono">Tags:</span>
              {selectedOppModal.tags.map((tag, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-gray-300">
                  #{tag}
                </span>
              ))}
            </div>

            {/* ACTIONS */}
            <div className="pt-3 border-t border-gray-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-gray-400 font-mono flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Deadline: {selectedOppModal.deadline}</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedOppModal.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg transition-all"
                >
                  <span>Visit Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
