import React from 'react';
import styles from './Tile.module.css';
import useGameStore from '../../stores/gameStore';
import useUiStore from '../../stores/uiStore';
import PlayerToken from './PlayerToken';
import { GROUP_COLORS, TILE_TYPE } from '../../data/constants';

const Tile = ({ tileData }) => {
  const players = useGameStore(state => state.players);
  const properties = useGameStore(state => state.properties);
  
  const selectedTileId = useUiStore(state => state.selectedTileId);
  const setSelectedTileId = useUiStore(state => state.setSelectedTileId);

  const isSelected = selectedTileId === tileData.id;
  const playersOnTile = players.filter(p => p.position === tileData.id);
  const propertyState = properties[tileData.id];

  // Helper for orientation classes
  const getSideClass = () => {
    switch (tileData.side) {
      case 'top': return styles.sideTop;
      case 'left': return styles.sideLeft;
      case 'right': return styles.sideRight;
      default: return styles.sideBottom; // default no rotation
    }
  };

  // Extract owner color if owned
  const owner = propertyState?.ownerId !== null 
    ? players.find(p => p.id === propertyState.ownerId)
    : null;

  return (
    <div 
      className={`${styles.tileWrapper} ${getSideClass()} ${isSelected ? styles.selected : ''}`}
      onClick={() => setSelectedTileId(tileData.id)}
    >
      {/* Top Banner (Property Color) */}
      {tileData.type === TILE_TYPE.PROPERTY && (
        <div 
          className={styles.colorBar} 
          style={{ backgroundColor: GROUP_COLORS[tileData.group] || '#ccc' }}
        >
           {/* Render houses/hotels if any */}
           {propertyState?.houses > 0 && !propertyState?.hotel && (
             <div className={styles.buildingsContainer}>
               {[...Array(propertyState.houses)].map((_, i) => (
                 <div key={`house-${i}`} className={styles.house} />
               ))}
             </div>
           )}
           {propertyState?.hotel && (
             <div className={styles.buildingsContainer}>
               <div className={styles.hotel} />
             </div>
           )}
        </div>
      )}

      {/* Main Content Area */}
      <div className={styles.contentRow}>
        <div className={styles.tileName}>
          {tileData.name}
          {tileData.flag && ` ${tileData.flag}`}
        </div>
        
        {tileData.icon && <div className={styles.tileIcon}>{tileData.icon}</div>}
        
        {/* Render Price or instructions */}
        {tileData.price && <div className={styles.tilePrice}>{tileData.price} WC</div>}
        {tileData.type === TILE_TYPE.TAX && <div className={styles.tilePrice}>Pay {tileData.amount} WC</div>}
      </div>

      {/* Players on this tile */}
      <div className={styles.tokensContainer}>
        {playersOnTile.map(player => (
          <PlayerToken key={player.id} player={player} />
        ))}
      </div>

      {/* Owner highlight/banner */}
      {owner && !propertyState?.mortgaged && (
        <div 
          className={styles.ownerBanner} 
          style={{ backgroundColor: owner.color?.hex }}
        />
      )}

      {/* Mortgage Overlay */}
      {propertyState?.mortgaged && (
        <div className={styles.mortgagedOverlay}>MORTGAGED</div>
      )}
    </div>
  );
};

export default Tile;
