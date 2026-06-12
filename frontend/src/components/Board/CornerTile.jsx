import React from 'react';
import styles from './Tile.module.css';
import useGameStore from '../../stores/gameStore';
import useUiStore from '../../stores/uiStore';
import PlayerToken from './PlayerToken';

const CornerTile = ({ tileData }) => {
  const players = useGameStore(state => state.players);
  const selectedTileId = useUiStore(state => state.selectedTileId);
  const setSelectedTileId = useUiStore(state => state.setSelectedTileId);

  // Get players currently on this tile
  const playersOnTile = players.filter(p => p.position === tileData.id);

  const getCornerSpecificClass = () => {
    switch (tileData.type) {
      case 'go': return styles.goTile;
      case 'jail': return styles.jailTile;
      case 'free_parking': return styles.fpTile;
      case 'go_to_jail': return styles.gotoJailTile;
      default: return '';
    }
  };

  const isSelected = selectedTileId === tileData.id;

  return (
    <div 
      className={`${styles.tileWrapper} ${styles.cornerTile} ${getCornerSpecificClass()} ${isSelected ? styles.selected : ''}`}
      onClick={() => setSelectedTileId(tileData.id)}
    >
      <div className={styles.cornerName}>{tileData.name}</div>
      <div className={styles.cornerIcon}>{tileData.icon}</div>
      {tileData.description && <div className={styles.cornerDesc}>{tileData.description}</div>}

      <div className={styles.tokensContainer}>
        {playersOnTile.map(player => (
          <PlayerToken key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
};

export default CornerTile;
