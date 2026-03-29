import './styles.css';
import { animate, stagger } from 'motion';
import { 
  createIcons, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  Film, 
  Clapperboard, 
  Sparkles 
} from 'lucide';

interface Movie {
  id: string;
  title: string;
  watched: boolean;
  addedAt: number;
}

class FlixList {
  private movies: Movie[] = [];
  private filter: 'all' | 'active' | 'watched' = 'all';
  private appElement: HTMLElement;
  private hasRenderedIntro = false;

  constructor() {
    this.appElement = document.getElementById('app')!;
    this.loadMovies();
    this.render();
    this.initEventListeners();
  }

  private loadMovies() {
    const saved = localStorage.getItem('flixlist_movies_vanilla');
    this.movies = saved ? JSON.parse(saved) : [];
  }

  private saveMovies() {
    localStorage.setItem('flixlist_movies_vanilla', JSON.stringify(this.movies));
  }

  private addMovie(title: string) {
    if (!title.trim()) return;
    const newMovie: Movie = {
      id: crypto.randomUUID(),
      title: title.trim(),
      watched: false,
      addedAt: Date.now(),
    };
    this.movies = [newMovie, ...this.movies];
    this.saveMovies();
    this.render();
    this.animateNewItem();
  }

  private toggleMovie(id: string) {
    this.movies = this.movies.map(m => m.id === id ? { ...m, watched: !m.watched } : m);
    this.saveMovies();
    this.render();
  }

  private removeMovie(id: string) {
    const element = document.querySelector(`[data-id="${id}"]`);
    if (element) {
      animate(element as any, { opacity: 0, scale: 0.9, x: 20 } as any, { duration: 0.3 }).finished.then(() => {
        this.movies = this.movies.filter(m => m.id !== id);
        this.saveMovies();
        this.render();
      });
    } else {
      this.movies = this.movies.filter(m => m.id !== id);
      this.saveMovies();
      this.render();
    }
  }

  private setFilter(filter: 'all' | 'active' | 'watched') {
    this.filter = filter;
    this.render();
  }

  private animateNewItem() {
    const firstItem = document.querySelector('.movie-item');
    if (firstItem) {
      animate(firstItem as any, { opacity: [0, 1], x: [-20, 0] } as any, { duration: 0.5, easing: [0.16, 1, 0.3, 1] } as any);
    }
  }

  private initEventListeners() {
    this.appElement.addEventListener('submit', (e) => {
      if ((e.target as HTMLElement).id === 'movie-form') {
        e.preventDefault();
        const input = document.getElementById('movie-input') as HTMLInputElement;
        this.addMovie(input.value);
        input.value = '';
      }
    });

    this.appElement.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      
      // Toggle
      const toggleBtn = target.closest('.toggle-btn');
      if (toggleBtn) {
        const id = toggleBtn.getAttribute('data-id')!;
        this.toggleMovie(id);
        return;
      }

      // Remove
      const removeBtn = target.closest('.remove-btn');
      if (removeBtn) {
        const id = removeBtn.getAttribute('data-id')!;
        this.removeMovie(id);
        return;
      }

      // Filter
      const filterBtn = target.closest('.filter-btn');
      if (filterBtn) {
        const filter = filterBtn.getAttribute('data-filter') as any;
        this.setFilter(filter);
        return;
      }
    });
  }

  private render() {
    const filteredMovies = this.movies.filter(m => {
      if (this.filter === 'active') return !m.watched;
      if (this.filter === 'watched') return m.watched;
      return true;
    });

    const stats = {
      total: this.movies.length,
      watched: this.movies.filter(m => m.watched).length,
    };

    this.appElement.innerHTML = `
      <div class="min-h-screen bg-[#050505] text-white selection:bg-[#E50914] selection:text-white overflow-x-hidden">
        <!-- Cinematic Background Image -->
        <div class="fixed inset-0 z-0 overflow-hidden">
          <div class="absolute inset-0 bg-image-container">
            <img 
              src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2070&auto=format&fit=crop" 
              alt="Classic Movie Theater"
              class="w-full h-full object-cover opacity-25 scale-105"
              referrerPolicy="no-referrer"
            />
            <div class="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/70 to-[#050505]"></div>
            <div class="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]"></div>
          </div>
        </div>

        <!-- Floating Particles Layer (Film Dust) -->
        <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          ${Array.from({ length: 30 }).map(() => `
            <div class="particle" style="
              left: ${Math.random() * 100}%;
              top: ${Math.random() * 100}%;
              width: ${Math.random() * 3 + 1}px;
              height: ${Math.random() * 3 + 1}px;
              animation-delay: ${Math.random() * 15}s;
              animation-duration: ${Math.random() * 15 + 15}s;
              background: ${Math.random() > 0.3 ? '#ffffff' : '#fef3c7'};
            "></div>
          `).join('')}
        </div>

        <!-- Background Atmosphere Glows -->
        <div class="fixed inset-0 pointer-events-none z-0">
          <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#E50914]/15 blur-[120px] rounded-full"></div>
          <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div class="relative z-10 max-w-2xl mx-auto px-6 py-20">
          <!-- Header Section -->
          <header class="mb-16 text-center header-animate">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-[#E50914]"></i>
              <span class="text-[10px] uppercase tracking-[0.2em] font-medium text-white/60">Cinematic Watchlist</span>
            </div>
            <h1 class="text-7xl font-display font-bold tracking-tighter mb-4">
              FLIX<span class="text-[#E50914]">LIST</span>
            </h1>
            <p class="text-white/40 text-lg font-light max-w-md mx-auto leading-relaxed">
              Curate your next cinematic journey with precision and style.
            </p>
          </header>

          <!-- Input Section -->
          <div class="mb-12 input-animate">
            <form id="movie-form" class="relative group">
              <div class="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <i data-lucide="film" class="w-5 h-5 text-white/20 group-focus-within:text-[#E50914] transition-colors"></i>
              </div>
              <input
                id="movie-input"
                type="text"
                placeholder="What's on your radar?"
                class="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-24 text-lg focus:outline-none focus:ring-2 focus:ring-[#E50914]/30 focus:border-[#E50914]/50 transition-all placeholder:text-white/20"
              />
              <button
                type="submit"
                class="absolute right-3 top-1/2 -translate-y-1/2 bg-[#E50914] hover:bg-[#ff0a16] text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all active:scale-95 flex items-center gap-2"
              >
                <i data-lucide="plus" class="w-4 h-4"></i>
                Add
              </button>
            </form>
          </div>

          <!-- Stats & Filters -->
          <div class="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8 px-2 stats-animate">
            <div class="flex items-center gap-6">
              <div class="flex flex-col">
                <span class="text-[10px] uppercase tracking-wider text-white/30 font-semibold mb-1">Total</span>
                <span class="text-xl font-display font-medium">${stats.total}</span>
              </div>
              <div class="w-px h-8 bg-white/10"></div>
              <div class="flex flex-col">
                <span class="text-[10px] uppercase tracking-wider text-white/30 font-semibold mb-1">Watched</span>
                <span class="text-xl font-display font-medium text-[#E50914]">${stats.watched}</span>
              </div>
            </div>

            <div class="flex bg-white/5 p-1 rounded-xl border border-white/10">
              ${['all', 'active', 'watched'].map((f) => `
                <button
                  data-filter="${f}"
                  class="filter-btn px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                    this.filter === f ? 'bg-white/10 text-white shadow-lg' : 'text-white/40 hover:text-white/60'
                  }"
                >
                  ${f}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- List Section -->
          <div id="movie-list" class="space-y-3">
            ${filteredMovies.length > 0 ? filteredMovies.map((movie) => `
              <div
                data-id="${movie.id}"
                class="movie-item group relative flex items-center justify-between p-5 rounded-2xl border transition-all ${
                  movie.watched 
                  ? 'bg-white/[0.02] border-white/5 opacity-50' 
                  : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.07] hover:border-white/20'
                }"
              >
                <div class="flex items-center gap-4 flex-1 min-w-0">
                  <button
                    data-id="${movie.id}"
                    class="toggle-btn flex-shrink-0 transition-transform active:scale-90"
                  >
                    ${movie.watched 
                      ? `<i data-lucide="check-circle-2" class="w-6 h-6 text-[#E50914]"></i>` 
                      : `<i data-lucide="circle" class="w-6 h-6 text-white/20 group-hover:text-white/40"></i>`
                    }
                  </button>
                  <span class="text-lg truncate transition-all ${movie.watched ? 'line-through text-white/30' : 'text-white/90'}">
                    ${movie.title}
                  </span>
                </div>
                
                <button
                  data-id="${movie.id}"
                  class="remove-btn opacity-0 group-hover:opacity-100 p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-red-500 transition-all"
                >
                  <i data-lucide="trash-2" class="w-5 h-5"></i>
                </button>
              </div>
            `).join('') : `
              <div class="py-20 text-center empty-state">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-6">
                  <i data-lucide="clapperboard" class="w-8 h-8 text-white/20"></i>
                </div>
                <h3 class="text-xl font-medium text-white/60 mb-2">No movies found</h3>
                <p class="text-white/30 font-light">Your watchlist is empty. Time to binge something?</p>
              </div>
            `}
          </div>

          <!-- Footer -->
          <footer class="mt-20 pt-10 border-t border-white/5 text-center">
            <p class="text-[10px] uppercase tracking-[0.3em] text-white/20 font-medium">
              Designed for the ultimate movie buff
            </p>
          </footer>
        </div>
      </div>
    `,
    
    // Re-initialize icons after innerHTML update
    createIcons({
      icons: {
        Plus,
        Trash2,
        CheckCircle2,
        Circle,
        Film,
        Clapperboard,
        Sparkles
      }
    });

    // Initial animations for first render
    if (!this.hasRenderedIntro) {
      const header = document.querySelector('.header-animate');
      const input = document.querySelector('.input-animate');
      const stats = document.querySelector('.stats-animate');
      
      if (header) animate(header as any, { opacity: [0, 1], y: [20, 0] } as any, { duration: 0.8 } as any);
      if (input) animate(input as any, { opacity: [0, 1], y: [20, 0] } as any, { duration: 0.8, delay: 0.1 } as any);
      if (stats) animate(stats as any, { opacity: [0, 1] } as any, { duration: 0.8, delay: 0.3 } as any);
      
      this.hasRenderedIntro = true;
    }

    // Animate list items if they exist
    const items = document.querySelectorAll('.movie-item');
    if (items.length > 0) {
      animate(items as any, { opacity: [0, 1], x: [-20, 0] } as any, { 
        delay: stagger(0.05),
        duration: 0.5
      } as any);
    }
  }
}

// Start the app
new FlixList();
