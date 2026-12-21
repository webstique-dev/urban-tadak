import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, ChevronDown } from 'lucide-react';
import { MENU_CATEGORIES, MENU_META } from '../data/menuData';
import MenuItemCard from '../components/MenuItemCard';

const DIETARY_FILTERS = [
  { id: 'all', label: 'All Dishes' },
  { id: 'veg', label: 'Vegetarian' },
  { id: 'non-veg', label: 'Non-Vegetarian' },
  { id: 'signature', label: 'Signature' },
  { id: 'spicy', label: 'Spicy' },
];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [dietaryFilter, setDietaryFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();

    return MENU_CATEGORIES.filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        const items = cat.items.filter((item) => {
          if (dietaryFilter === 'veg' && item.dietary !== 'veg' && item.dietary !== 'both') {
            return false;
          }
          if (
            dietaryFilter === 'non-veg' &&
            item.dietary !== 'non-veg' &&
            item.dietary !== 'both'
          ) {
            return false;
          }
          if (dietaryFilter === 'signature' && !item.signature) return false;
          if (dietaryFilter === 'spicy' && !item.spicy) return false;

          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            item.chinese.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
          );
        });
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, dietaryFilter, query]);

  const totalVisible = filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0);

  return (
    <div className="bg-white min-h-screen">
      {/* Menu Header */}
      <section className="pt-14 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 bg-[#FFF4E6] text-[#141414] border-b border-[#FF4D00]/15 text-center px-4">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
          Urban Tadka • 城市塔德卡
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          RESTAURANT MENU • 菜單
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3 max-w-xl mx-auto">
          Authentic Indian Cuisine &amp; Tandoori Specialities
        </p>
        <p className="text-xs font-semibold text-[#D94100] mt-1.5">
          {MENU_META.serviceChargeNote}
        </p>

        {/* Legend with transparent PNG icons */}
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-6 px-6 py-2.5 rounded-full bg-white border border-[#FF4D00]/20 shadow-sm">
          {MENU_META.legend.map((entry) => (
            <div key={entry.key} className="flex items-center gap-2 text-xs font-medium text-[#141414]">
              <img
                src={entry.icon}
                alt=""
                className="w-4 h-4 object-contain"
              />
              <span>{entry.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-[#141414]/10">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between gap-2.5 sm:gap-3">
            {/* Search */}
            <div className="relative w-full sm:col-span-2 lg:flex-1 lg:max-w-sm min-w-0">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes, paneer, tandoori..."
                aria-label="Search menu dishes"
                className="w-full rounded-full bg-[#FFF4E6] border border-[#FF4D00]/20 text-[#141414] placeholder:text-[#737373] pl-10 pr-9 py-2.5 text-sm focus:outline-none focus:border-[#FF4D00]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Dropdown Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 sm:col-span-2 lg:flex lg:items-center gap-2.5 sm:gap-3 min-w-0">
              {/* Category Dropdown */}
              <div className="relative w-full lg:w-60 min-w-0">
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  aria-label="Filter by category"
                  className="appearance-none w-full rounded-full bg-[#FFF4E6] border border-[#FF4D00]/20 text-[#141414] font-mono text-xs font-bold uppercase tracking-wider pl-4 pr-10 py-2.5 [color-scheme:light] focus:outline-none focus:border-[#FF4D00] cursor-pointer truncate"
                >
                  <option value="all">All Categories</option>
                  {MENU_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.title}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="w-4 h-4 text-[#FF4D00] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                />
              </div>

              {/* Dietary Dropdown */}
              <div className="relative w-full lg:w-48 min-w-0">
                <select
                  value={dietaryFilter}
                  onChange={(e) => setDietaryFilter(e.target.value)}
                  aria-label="Filter by dietary preference"
                  className="appearance-none w-full rounded-full bg-[#FFF4E6] border border-[#FF4D00]/20 text-[#141414] font-mono text-xs font-bold uppercase tracking-wider pl-4 pr-10 py-2.5 [color-scheme:light] focus:outline-none focus:border-[#FF4D00] cursor-pointer truncate"
                >
                  {DIETARY_FILTERS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="w-4 h-4 text-[#FF4D00] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="bg-white max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="flex flex-col items-center justify-center gap-2 text-center text-xs font-mono text-muted mb-8">
          <span>Showing {totalVisible} dishes</span>
          {(selectedCategory !== 'all' || dietaryFilter !== 'all' || query) && (
            <button
              type="button"
              onClick={() => {
                handleCategoryChange('all');
                setDietaryFilter('all');
                setQuery('');
              }}
              className="underline text-[#FF4D00] hover:text-[#FF6A2B]"
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 bg-[#FFF4E6] rounded-2xl border border-[#FF4D00]/20">
            <p className="font-display text-xl font-bold text-ink mb-2">
              No dishes match your filter
            </p>
            <p className="text-sm text-muted mb-5">
              Try clearing your search or switching dietary filters.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange('all');
                setDietaryFilter('all');
                setQuery('');
              }}
              className="btn-primary"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {filteredCategories.map((category) => (
              <section key={category.id} id={category.id}>
                <div className="flex flex-col items-center text-center gap-2 pb-5 mb-8 border-b-2 border-[#FF4D00]/60">
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#141414]">
                    {category.title}
                  </h2>
                  <p className="font-mono text-sm font-bold text-[#FF4D00]">
                    {category.chinese}
                  </p>
                  <span className="rounded-full bg-[#FFF4E6] border border-[#FF4D00]/25 px-3.5 py-1 text-xs font-mono font-semibold text-[#141414]">
                    {category.items.length} {category.items.length === 1 ? 'Item' : 'Items'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
                  {category.items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-[#FFF4E6] border border-[#FF4D00]/20 text-[#141414] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-bold">
              Ready to dine with us in Tsim Sha Tsui?
            </h3>
            <p className="text-sm text-[#555555] mt-1">{MENU_META.serviceChargeNote}</p>
          </div>
          <Link to="/book-table" className="btn-primary shrink-0">
            Book Your Table
          </Link>
        </div>
      </section>
    </div>
  );
}
