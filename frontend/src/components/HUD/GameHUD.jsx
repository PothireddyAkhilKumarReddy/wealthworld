import React from 'react';
import styles from './HUD.module.css';
import useGameStore from '../../stores/gameStore';
import GlassPanel from '../Common/GlassPanel';
import PlayerPanel from '../Player/PlayerPanel';
import ActionBar from './ActionBar';
import GameLog from './GameLog';

const GameHUD = () => {
    const players = useGameStore(state => state.players);
    const currentPlayerIndex = useGameStore(state => state.currentPlayerIndex);
    
    // Sort players so current player is evident, or just list them
    return (
        <div className={styles.hudContainer}>
            {/* Top Bar - Game Info & Opponents */}
            <div className={styles.topBar}>
                <div className={styles.playersList}>
                    {players.map((player, index) => (
                        <PlayerPanel 
                            key={player.id} 
                            player={player} 
                            isActive={index === currentPlayerIndex}
                            compact={true}
                        />
                    ))}
                </div>
            </div>

            {/* Bottom Area - Current Player Actions & Log */}
            <div className={styles.bottomArea}>
                <GlassPanel heavy className={styles.logPanel}>
                    <GameLog />
                </GlassPanel>
                
                <div className={styles.actionArea}>
                    <PlayerPanel 
                        player={players[currentPlayerIndex]} 
                        isActive={true} 
                        fullDisplay={true} 
                    />
                    <ActionBar />
                </div>
            </div>
        </div>
    );
};

export default GameHUD;
