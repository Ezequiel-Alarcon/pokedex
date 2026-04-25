import { useEffect, useState } from 'react';
import type { PokemonDetail } from '../types/pokemon';

interface PokemonCardProps {
    name: string;
    isSelected: boolean;
    onSelect: (name: string) => void;
}

// colores por tipo - los busqué en internet, no son perfectos pero zafan
const typeColors: Record<string, string> = {
    fire: 'from-orange-400 to-red-500',
    water: 'from-blue-400 to-blue-600',
    grass: 'from-green-400 to-emerald-600',
    electric: 'from-yellow-300 to-yellow-500',
    poison: 'from-purple-400 to-purple-600',
    bug: 'from-lime-400 to-green-500',
    normal: 'from-gray-300 to-gray-400',
    ground: 'from-amber-500 to-amber-700',
    fairy: 'from-pink-300 to-pink-500',
    fighting: 'from-red-500 to-red-700',
    psychic: 'from-pink-400 to-fuchsia-500',
    rock: 'from-stone-400 to-stone-600',
    ghost: 'from-indigo-400 to-purple-700',
    ice: 'from-cyan-300 to-blue-400',
    dragon: 'from-indigo-500 to-violet-700',
};

const typeBadgeColors: Record<string, string> = {
    fire: 'bg-orange-500',
    water: 'bg-blue-500',
    grass: 'bg-green-500',
    electric: 'bg-yellow-400 text-slate-800',
    poison: 'bg-purple-500',
    bug: 'bg-lime-500',
    normal: 'bg-gray-400',
    ground: 'bg-amber-600',
    fairy: 'bg-pink-400',
    fighting: 'bg-red-600',
    psychic: 'bg-fuchsia-500',
    rock: 'bg-stone-500',
    ghost: 'bg-indigo-600',
    ice: 'bg-cyan-400 text-slate-800',
    dragon: 'bg-indigo-600',
};

const statNames: Record<string, string> = {
    hp: 'HP',
    attack: 'ATK',
    defense: 'DEF',
    'special-attack': 'SP.ATK',
    'special-defense': 'SP.DEF',
    speed: 'SPD',
};

export const PokemonCard = ({ name, isSelected, onSelect }: PokemonCardProps) => {
    const [details, setDetails] = useState<PokemonDetail | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
                if (!response.ok) {
                    throw new Error('Error al cargar');
                }
                const data = await response.json();
                setDetails(data);
            } catch (error) {
                console.error('Error fetching pokemon details:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [name]);

    if (loading) {
        return (
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 h-72 flex flex-col items-center justify-center gap-3 animate-pulse">
                <div className="w-20 h-20 rounded-full bg-white/10"></div>
                <div className="w-24 h-4 bg-white/10 rounded"></div>
            </div>
        );
    }

    if (!details) {
        return (
            <div className="rounded-2xl bg-white/5 border border-red-500/30 p-6 h-72 flex items-center justify-center">
                <p className="text-red-400">Error al cargar</p>
            </div>
        );
    }

    const mainType = details.types[0]?.type.name || 'normal';
    const gradient = typeColors[mainType] || typeColors.normal;

    return (
        <div
            onClick={() => onSelect(name)}
            className={`
                cursor-pointer rounded-2xl overflow-hidden transition-all duration-300
                bg-white/5 border backdrop-blur-sm
                hover:scale-105 hover:bg-white/10
                ${isSelected
                    ? 'border-white/40 shadow-lg shadow-purple-500/20 ring-2 ring-purple-400/50'
                    : 'border-white/10 hover:border-white/20'
                }
            `}
        >
            {/* barra de color arriba según tipo */}
            <div className={`h-2 bg-gradient-to-r ${gradient}`}></div>

            <div className="p-5">
                {/* imagen + nombre */}
                <div className="flex flex-col items-center">
                    <div className={`w-28 h-28 rounded-full bg-gradient-to-br ${gradient} opacity-20 absolute`}></div>
                    <img
                        src={details.sprites.front_default || ''}
                        alt={name}
                        className="w-24 h-24 relative z-10 drop-shadow-lg"
                    />
                    <p className="text-xs text-purple-400 mt-1 font-mono">
                        #{String(details.id).padStart(3, '0')}
                    </p>
                    <h3 className="capitalize font-bold text-lg text-white mt-1">
                        {name}
                    </h3>

                    {/* badges de tipo */}
                    <div className="flex gap-2 mt-2">
                        {details.types.map((t) => (
                            <span
                                key={t.type.name}
                                className={`text-xs px-3 py-0.5 rounded-full text-white font-medium ${typeBadgeColors[t.type.name] || 'bg-gray-500'}`}
                            >
                                {t.type.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* stats - solo si está seleccionado */}
                {isSelected && (
                    <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="space-y-2">
                            {details.stats.map((stat) => (
                                <div key={stat.stat.name} className="flex items-center gap-2">
                                    <span className="text-xs text-purple-300 w-16 font-mono">
                                        {statNames[stat.stat.name] || stat.stat.name}
                                    </span>
                                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full bg-gradient-to-r ${gradient} rounded-full transition-all duration-500`}
                                            style={{ width: `${Math.min((stat.base_stat / 255) * 100, 100)}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-xs text-white/60 font-mono w-8 text-right">
                                        {stat.base_stat}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* info extra */}
                        <div className="flex justify-around mt-4 text-center">
                            <div>
                                <p className="text-xs text-purple-400">Altura</p>
                                <p className="text-white font-bold">{(details.height / 10).toFixed(1)}m</p>
                            </div>
                            <div>
                                <p className="text-xs text-purple-400">Peso</p>
                                <p className="text-white font-bold">{(details.weight / 10).toFixed(1)}kg</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
