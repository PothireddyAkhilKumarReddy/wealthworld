import React from 'react';
import styles from './HUD.module.css';
import useGameStore from '../../stores/gameStore';
import { TURN_PHASE } from '../../data/constants';
import Button from '../Common/Button';

// Mock function for roll (will be replaced by actual logic in engine later)
const handleRollClick = () => {
   // We will connect this to DiceScene
   console.log("Rolling...");
};

const ActionBar = () => {
    const turnPhase = useGameStore(state => state.turnPhase);
    const players = useGameStore(state => state.players);
    const currentPlayerIndex = useGameStore(state => state.currentPlayerIndex);

    const currentPlayer = players[currentPlayerIndex];

    return (
        <div className={styles.actionBar}>
            {turnPhase === TURN_PHASE.PRE_ROLL && (
                <Button variant="primary" fullWidth onClick={handleRollClick}>
                    🎲 Roll Dice
                </Button>
            )}

            {turnPhase === TURN_PHASE.ACTION && (
                <div className={styles.actionButtons}>
                    <Button variant="success">Buy Property</Button>
                    <Button variant="danger">Pass / Auction</Button>
                </div>
            )}

            {turnPhase === TURN_PHASE.POST_ACTION && (
                <div className={styles.actionButtons}>
                    <Button variant="default">Build</Button>
                    <Button variant="default">Trade</Button>
                    <Button variant="danger">End Turn</Button>
                </div>
            )}

            {currentPlayer?.inJail && turnPhase === TURN_PHASE.JAIL_DECISION && (
                <div className={styles.actionButtons}>
                    <Button variant="primary">Roll for Doubles</Button>
                    <Button variant="danger">Pay 50 WC</Button>
                    <Button variant="success">Use Card</Button>
                </div>
            )}
        </div>
    );
};

export default ActionBar;
