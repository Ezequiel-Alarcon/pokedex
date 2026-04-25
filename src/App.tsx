import { useEffect, useState } from 'react';
import type { PokemonListItem } from './types/pokemon';
import { PokemonList } from './components/PokemonList';

function App() {
  const [pokemonlist, setPokemonlist] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemonList = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10000');
        if (!response.ok) {
          throw new Error('Error al cargar la lista de pokémon');
        }
        const data = await response.json();
        setPokemonlist(data.results);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };
    fetchPokemonList();
  }, []);

  const handlePokemonClick = (name: string) => {
    setSelectedPokemon(selectedPokemon === name ? null : name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-700 border-4 border-white/80 shadow-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full border-2 border-slate-800"></div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Pokédex</h1>
            <p className="text-purple-300 text-sm">Explorá los primeros 20 pokémon</p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-purple-400 border-t-transparent animate-spin"></div>
            <p className="text-purple-200 text-lg">Cargando pokémon...</p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="text-5xl">:(</div>
            <p className="text-red-400 text-lg font-semibold">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors"
            >
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && (
          <PokemonList
            pokemons={pokemonlist}
            selected={selectedPokemon}
            onSelect={handlePokemonClick}
          />
        )}
      </main>
    </div>
  );
}

export default App;
