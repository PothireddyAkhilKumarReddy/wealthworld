import React, { useMemo } from 'react';
import styles from './Board.module.css';
import useGameStore from '../../stores/gameStore';
import Tile from './Tile';
import CornerTile from './CornerTile';

const Board = () => {
    const mapConfig = useGameStore(state => state.mapConfig);
    const roomConfig = useGameStore(state => state.roomConfig);

    // If map isn't loaded yet
    if (!mapConfig || !roomConfig) {
        return <div style={{color:'white'}}>Loading board...</div>;
    }

    const { mapSize } = roomConfig;
    const isSmall = mapSize === 'small';
    const gridClass = isSmall ? styles.gridSmall : styles.gridBig;
    const tilesPerSide = isSmall ? 7 : 10;
    const tilesInBetween = tilesPerSide - 2;

    // Helper to extract segments
    const getCorner = (index) => mapConfig.find(t => t.id === index);
    
    // Bottom: id 1 to tilesInBetween (R to L)
    const bottomRow = useMemo(() => {
        return mapConfig
            .filter(t => t.id > 0 && t.id <= tilesInBetween)
            .sort((a, b) => b.id - a.id); // Reversing for visual R->L
    }, [mapConfig, tilesInBetween]);

    // Left: id (tilesInBetween+1)+1 to ... (Bottom to Top)
    const leftCol = useMemo(() => {
        const start = tilesPerSide; // First corner + inbetweens = length. First tile is length. wait, id uses 0-based.
        // Corner 1: 0 (BotRight)
        // Corner 2: tilesInBetween + 1 (BotLeft)
        const corner2 = tilesInBetween + 1;
        return mapConfig
            .filter(t => t.id > corner2 && t.id < corner2 + 1 + tilesInBetween)
            .sort((a, b) => b.id - a.id); // Reversing because CSS Grid places from Top to Bot, we want Top to Bot visually (id decreases)
    }, [mapConfig, tilesInBetween, tilesPerSide]);

    // Top:
    const topRow = useMemo(() => {
        const corner3 = (tilesInBetween + 1) * 2; // TopLeft
        return mapConfig
            .filter(t => t.id > corner3 && t.id < corner3 + 1 + tilesInBetween)
            .sort((a, b) => a.id - b.id); // L->R
    }, [mapConfig, tilesInBetween]);

    // Right:
    const rightCol = useMemo(() => {
        const corner4 = (tilesInBetween + 1) * 3; // TopRight
        return mapConfig
            .filter(t => t.id > corner4)
            .sort((a, b) => a.id - b.id); // T->B
    }, [mapConfig, tilesInBetween]);

    // Corners
    const cGo = getCorner(0); // Bottom Right
    const cJail = getCorner(tilesInBetween + 1); // Bottom Left
    const cParking = getCorner((tilesInBetween + 1) * 2); // Top Left
    const cGoToJail = getCorner((tilesInBetween + 1) * 3); // Top Right

    return (
        <div className={styles.boardContainer}>
            <div className={`${styles.boardInternal} ${gridClass}`}>
                
                {/* --- Row 1 (Top) --- */}
                {/* Top Left Corner */}
                <CornerTile tileData={cParking} />
                {/* Top Edge (Left to Right) */}
                {topRow.map(t => <Tile key={t.id} tileData={t} />)}
                {/* Top Right Corner */}
                <CornerTile tileData={cGoToJail} />

                {/* --- Middle Rows --- */}
                {/* Left col renders from top down (highest IDs first), Right col renders top down */}
                {Array.from({ length: tilesInBetween }).map((_, idx) => {
                    return (
                        <React.Fragment key={`mid-${idx}`}>
                            {/* Left Tile */}
                            <Tile tileData={leftCol[idx]} />
                            
                            {/* Center Area (only spans middle on first iteration) */}
                            {idx === 0 && (
                                <div 
                                    className={styles.centerArea} 
                                    style={{ 
                                        gridColumn: `2 / span ${tilesInBetween}`, 
                                        gridRow: `2 / span ${tilesInBetween}` 
                                    }}
                                >
                                    <div className={styles.boardLogo}>
                                        <h1>WEALTH WORLD</h1>
                                        <p>{isSmall ? 'Small Map' : 'Big Map'}</p>
                                    </div>
                                </div>
                            )}

                            {/* Right Tile */}
                            <Tile tileData={rightCol[idx]} />
                        </React.Fragment>
                    )
                })}

                {/* --- Row 3 (Bottom) --- */}
                {/* Bottom Left Corner */}
                <CornerTile tileData={cJail} />
                {/* Bottom Edge (Right to Left in array, but visually Left to Right in grid if we reverse the array. Wait! 
                Grid auto placement is Left to Right. If bottom is Right to Left (ID 9 on left, ID 1 on right),
                then the array mapped here will be placed from Left to Right. We sorted `bottomRow` descending. 
                So highest ID is first (leftmost) and lowest ID is last (rightmost). This is correct! */}
                {bottomRow.map(t => <Tile key={t.id} tileData={t} />)}
                {/* Bottom Right Corner */}
                <CornerTile tileData={cGo} />
            </div>
        </div>
    );
};

export default Board;
