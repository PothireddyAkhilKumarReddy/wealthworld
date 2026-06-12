import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Common/Button';
import GlassPanel from '../components/Common/GlassPanel';
import styles from './Pages.module.css'; // Assume shared page styles

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className={styles.pageContainer} style={{ justifyContent: 'center', alignItems: 'center' }}>
            <GlassPanel heavy className={styles.heroPanel}>
                <h1 className={styles.titleMain}>WEALTH WORLD</h1>
                <p className={styles.subtitle}>Conquer the globe. Build your empire.</p>
                
                <div className={styles.heroButtons}>
                    <Button variant="primary" onClick={() => navigate('/play')} className={styles.hugeBtn}>
                        Play Game
                    </Button>
                </div>
            </GlassPanel>
        </div>
    );
};

export default HomePage;
