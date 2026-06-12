import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Common/Button';
import GlassPanel from '../components/Common/GlassPanel';
import styles from './Pages.module.css';
import useGameStore from '../stores/gameStore';
import { ROOM_CONFIG, PLAYER_COLORS, PLAYER_AVATARS } from '../data/constants';
import smallMapData from '../data/smallMap';
import bigMapData from '../data/bigMap';

const LobbyPage = () => {
    const navigate = useNavigate();
    const initGame = useGameStore(state => state.initGame);

    const [settings, setSettings] = useState({
        startingMoney: 1500,
        mapSize: 'small',
        auctionMode: false,
        evenBuilding: true,
        turnTimer: 60,
        botFill: false
    });

    const [players, setPlayers] = useState([
        { id: 'p1', name: 'Player 1', isBot: false, color: PLAYER_COLORS[0], avatar: PLAYER_AVATARS[0] },
        { id: 'p2', name: 'Player 2', isBot: false, color: PLAYER_COLORS[1], avatar: PLAYER_AVATARS[1] }
    ]);

    const addPlayer = () => {
        if (players.length >= ROOM_CONFIG.MAP_SIZES[settings.mapSize.toUpperCase()].maxPlayers) return;
        const newIdx = players.length;
        setPlayers([...players, { 
            id: `p${newIdx+1}`, 
            name: `Player ${newIdx+1}`, 
            isBot: false, 
            color: PLAYER_COLORS[newIdx], 
            avatar: PLAYER_AVATARS[newIdx] 
        }]);
    };

    const handleStartLocal = () => {
        const mapData = settings.mapSize === 'small' ? smallMapData : bigMapData;
        
        let finalPlayers = [...players];
        if (settings.botFill) {
            const maxP = ROOM_CONFIG.MAP_SIZES[settings.mapSize.toUpperCase()].maxPlayers;
            while(finalPlayers.length < maxP) {
                const bIdx = finalPlayers.length;
                finalPlayers.push({
                    id: `bot_${bIdx}`, name: `Bot ${bIdx}`, isBot: true, color: PLAYER_COLORS[bIdx], avatar: '🤖'
                });
            }
        }

        initGame(finalPlayers, settings, mapData);
        navigate('/game/local');
    };

    return (
        <div className={styles.pageContainer}>
            <GlassPanel heavy className={styles.lobbyPanel}>
                <h2>Game Lobby Setup</h2>
                
                <div className={styles.settingsGrid}>
                    <div className={styles.settingGroup}>
                        <label>Map Size</label>
                        <select 
                            value={settings.mapSize} 
                            onChange={(e) => setSettings({...settings, mapSize: e.target.value})}
                        >
                            <option value="small">Small Map (Upto 4 players)</option>
                            <option value="big">Big Map (Upto 8 players)</option>
                        </select>
                    </div>
                    
                    <div className={styles.settingGroup}>
                        <label>Starting Money (WC)</label>
                        <select 
                            value={settings.startingMoney} 
                            onChange={(e) => setSettings({...settings, startingMoney: Number(e.target.value)})}
                        >
                            {ROOM_CONFIG.STARTING_MONEY_OPTIONS.map(amt => (
                                <option key={amt} value={amt}>{amt} WC</option>
                            ))}
                        </select>
                    </div>

                    <div className={styles.settingGroup}>
                        <label>
                            <input 
                                type="checkbox" 
                                checked={settings.auctionMode} 
                                onChange={(e) => setSettings({...settings, auctionMode: e.target.checked})} 
                            />
                            Enable Auctions
                        </label>
                    </div>

                    <div className={styles.settingGroup}>
                        <label>
                            <input 
                                type="checkbox" 
                                checked={settings.evenBuilding} 
                                onChange={(e) => setSettings({...settings, evenBuilding: e.target.checked})} 
                            />
                            Even Building Rule
                        </label>
                    </div>
                    
                    <div className={styles.settingGroup}>
                        <label>
                            <input 
                                type="checkbox" 
                                checked={settings.botFill} 
                                onChange={(e) => setSettings({...settings, botFill: e.target.checked})} 
                            />
                            Fill with Bots
                        </label>
                    </div>
                </div>

                <div className={styles.playersListSetup}>
                    <h3>Players ({players.length} / {ROOM_CONFIG.MAP_SIZES[settings.mapSize.toUpperCase()].maxPlayers})</h3>
                    {players.map((p, i) => (
                        <div key={p.id} className={styles.playerSetupRow}>
                            <span style={{ color: p.color.hex, fontSize: '1.5rem' }}>{p.avatar}</span>
                            <input 
                                type="text" 
                                value={p.name} 
                                onChange={(e) => {
                                    const newP = [...players];
                                    newP[i].name = e.target.value;
                                    setPlayers(newP);
                                }}
                            />
                        </div>
                    ))}
                    {players.length < ROOM_CONFIG.MAP_SIZES[settings.mapSize.toUpperCase()].maxPlayers && (
                        <Button variant="default" onClick={addPlayer}>+ Add Player</Button>
                    )}
                </div>

                <div className={styles.lobbyActions}>
                    <Button variant="primary" onClick={handleStartLocal} fullWidth>
                        Start Local Game
                    </Button>
                    {/* Online creation logic will go here in Phase 2 */}
                </div>
            </GlassPanel>
        </div>
    );
};

export default LobbyPage;
