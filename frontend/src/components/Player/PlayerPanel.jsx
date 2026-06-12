import React from 'react';
import styles from './Player.module.css';

const PlayerPanel = ({ player, isActive, compact = false, fullDisplay = false }) => {
    if (!player) return null;

    const borderColor = player.color?.hex || '#fff';

    if (fullDisplay) {
        return (
            <div className={`${styles.panel} ${styles.fullDisplay}`} style={{ borderLeftColor: borderColor }}>
                <div className={styles.fullHeader}>
                    <div className={`${styles.avatar} ${styles.fullAvatar}`} style={{ backgroundColor: `${borderColor}40` }}>
                        {player.avatar}
                    </div>
                    <div className={styles.fullInfo}>
                        <div className={styles.name}>{player.name}</div>
                        <div className={styles.money}>{player.money} WC</div>
                    </div>
                </div>
                <div className={styles.statsRow}>
                    <span>Properties: {player.properties.length}</span>
                    {player.inJail && <span style={{color: 'var(--danger)'}}>In Jail ({player.jailTurns}/3)</span>}
                </div>
            </div>
        );
    }

    return (
        <div 
            className={`${styles.panel} ${isActive ? styles.active : ''} ${player.bankrupt ? styles.bankrupt : ''}`}
            style={{ borderLeftColor: borderColor }}
        >
            <div className={styles.avatar} style={{ backgroundColor: `${borderColor}40` }}>
                {player.avatar}
            </div>
            <div className={styles.info}>
                <div className={styles.name}>{player.name}</div>
                {player.bankrupt ? (
                    <div className={styles.bankruptText}>Bankrupt</div>
                ) : (
                    <div className={styles.money}>{player.money} WC</div>
                )}
            </div>
        </div>
    );
};

export default PlayerPanel;
