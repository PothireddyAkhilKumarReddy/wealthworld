import React from 'react';
import styles from '../HUD/HUD.module.css';
import useGameStore from '../../stores/gameStore';

const GameLog = () => {
    const logs = useGameStore(state => state.log);

    return (
        <>
            <div className={styles.logHeader}>Game Log</div>
            <div className={styles.logContent}>
                {logs.slice().reverse().map((entry, idx) => (
                    <div key={idx} className={`${styles.logEntry} ${styles[entry.type]}`}>
                        {entry.message}
                    </div>
                ))}
            </div>
        </>
    );
};

export default GameLog;
