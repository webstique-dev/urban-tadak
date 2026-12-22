import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, ChevronDown } from 'lucide-react';
import { MENU_CATEGORIES, MENU_META } from '../data/menuData';
import MenuItemCard from '../components/MenuItemCard';
import UtPage from '../components/page/UtPage';
import PageHero from '../components/page/PageHero';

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

  const resetAll = () => {
    handleCategoryChange('all');
    setDietaryFilter('all');
    setQuery('');
  };

  return (
    <UtPage className="min-h-screen">
      <PageHero
        kicker="Urban Tadka · 城市塔德卡"
        title={
          <>
            Restaurant <span className="text-ut-clay">menu</span>
          </>
        }
        chinese="菜單"
        lead="Authentic Indian Cuisine & Tandoori Specialities"
      >
        <p className="text-[0.95rem] font-semibold text-ut-turmeric">{MENU_META.serviceChargeNote}</p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          {MENU_META.legend.map((entry) => (
            <li key={entry.key} className="flex items-center gap-2 text-[0.92rem] text-ut-paper/80">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ut-paper">
                <img src={entry.icon} alt="" width="14" height="14" className="h-3.5 w-3.5 object-contain" />
              </span>
              {entry.label}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Filter & search bar */}
      <section className="sticky top-[4.5rem] sm:top-[5.25rem] lg:top-[5.75rem] z-30 bg-ut-paper/95 backdrop-blur-md border-b border-ut-ink/10">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 py-3">
          <div className="grid grid-cols-2 lg:flex lg:items-center gap-2.5 sm:gap-3">
            <div className="relative col-span-2 lg:flex-1 lg:max-w-md min-w-0">
              <Search className="w-4 h-4 text-ut-smoke absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes, paneer, tandoori..."
                aria-label="Search menu dishes"
                className="ut-input !min-h-[2.75rem] !pl-10 !pr-9"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ut-smoke hover:text-ut-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="relative min-w-0 lg:w-60">
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                aria-label="Filter by category"
                className="ut-input !min-h-[2.75rem] truncate"
              >
                <option value="all">All categories</option>
                {MENU_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.title}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="w-4 h-4 text-ut-clay pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="relative min-w-0 lg:w-52">
              <select
                value={dietaryFilter}
                onChange={(e) => setDietaryFilter(e.target.value)}
                aria-label="Filter by dietary preference"
                className="ut-input !min-h-[2.75rem] truncate"
              >
                {DIETARY_FILTERS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="w-4 h-4 text-ut-clay pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>
      </section>

      {/* Menu content */}
      <section className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 text-[0.92rem] text-ut-smoke" aria-live="polite">
          <span>Showing {totalVisible} dishes</span>
          {(selectedCategory !== 'all' || dietaryFilter !== 'all' || query) && (
            <button type="button" onClick={resetAll} className="ut-link text-ut-clay font-semibold">
              Reset all filters
            </button>
          )}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="py-20 text-center border-y border-ut-ink/10">
            <p className="font-serif text-[1.8rem] font-bold">No dishes match your filter</p>
            <p className="mt-2 text-ut-smoke">Try clearing your search or switching dietary filters.</p>
            <button type="button" onClick={resetAll} className="ut-btn ut-btn-clay mt-7">
              <span>Show full menu</span>
            </button>
          </div>
        ) : (
          <div className="space-y-20 sm:space-y-24">
            {filteredCategories.map((category) => (
              <section key={category.id} id={category.id} aria-labelledby={`cat-${category.id}`} className="scroll-mt-48">
                <header className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-ut-ink/15 pb-5">
                  <div>
                    <h2 id={`cat-${category.id}`} className="text-[clamp(2rem,5vw,3.2rem)]">
                      {category.title}
                    </h2>
                    <p className="mt-1 tracking-[0.25em] text-ut-clay">{category.chinese}</p>
                  </div>
                  <span className="text-[0.9rem] text-ut-smoke">
                    {category.items.length} {category.items.length === 1 ? 'dish' : 'dishes'}
                  </span>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-6 gap-y-12">
                  {category.items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>

      {/* Closing call to action */}
      <section className="bg-ut-ink text-ut-paper">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h3 data-split className="text-[clamp(2rem,5vw,3.4rem)] max-w-[18ch]">
              Ready to dine with us in Tsim Sha Tsui?
            </h3>
            <p className="mt-3 text-ut-paper/70">{MENU_META.serviceChargeNote}</p>
          </div>
          <Link to="/book-table" className="ut-btn ut-btn-clay shrink-0">
            <span>Book your table</span>
          </Link>
        </div>
      </section>
    </UtPage>
  );
}
