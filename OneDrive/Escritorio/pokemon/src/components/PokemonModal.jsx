import React from 'react';
const statIcons = {
    hp: '❤️',
    attack: '⚔️',
    defense: '🛡️',
    'special-attack': '🔮',
    'special-defense:': '✨', 
    speed: '👟'
};

const PokemonModal = ({ pokemon, onClose }) => {
    if (!pokemon) return null;

    
    const formatStatName = (name) => {
        if (name === 'special-attack') return 'Sp. Atk';
        if (name === 'special-defense') return 'Sp. Def';
        return name;
    };

    return (
        <div className="pokemon-modal-overlay" onClick={onClose}>
            <div className="pokemon-modal-content" onClick={(e) => e.stopPropagation()}>
                
                <button className="back-button" onClick={onClose}>
                   &#x2190; Regresar 
                </button>
                
                <div className="pokemon-header">
                    <img 
                        src={pokemon.sprites.other['official-artwork'].front_default} 
                        alt={pokemon.name} 
                        className="pokemon-detail-image"
                    />
                    <h2 className="pokemon-detail-name">{pokemon.name}</h2>
                </div>

                <div className="pokemon-details">
                    <h3 className="stats-title">Estadísticas Base</h3>
                    <div className="stats-list">
                        {pokemon.stats.map(stat => (
                            <div key={stat.stat.name} className="stat-item">
                                <div className="stat-info">
                                    <span className="stat-icon">{statIcons[stat.stat.name] || '📊'}</span>
                                    <span className="stat-name">{formatStatName(stat.stat.name)}:</span>
                                    <span className="stat-value">{stat.base_stat}</span>
                                </div>
                                <div className="stat-bar-container">
                                    <div 
                                        className="stat-bar-fill" 
                                        style={{ width: `${(stat.base_stat / 255) * 100}%` }} 
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PokemonModal;