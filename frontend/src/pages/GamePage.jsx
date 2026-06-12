import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Board from '../components/Board/Board';
import DiceScene from '../components/Dice/DiceScene';
import GameHUD from '../components/HUD/GameHUD';
import PropertyModal from '../components/Property/PropertyModal';
import EventCardModal from '../components/Property/EventCardModal';
import TradeModal from '../components/Property/TradeModal';
import useGameStore from '../stores/gameStore';
import { GAME_PHASE, TURN_PHASE } from '../data/constants';

const GamePage = () => {
    const navigate = useNavigate();
    const gamePhase = useGameStore(state => state.gamePhase);
    const diceValues = useGameStore(state => state.diceValues);
    const turnPhase = useGameStore(state => state.turnPhase);

    const [isRolling, setIsRolling] = useState(false);

    useEffect(() => {
        if (gamePhase !== GAME_PHASE.PLAYING) {
            navigate('/');
        }
    }, [gamePhase, navigate]);

    // Simple roll listener effect to trigger 3D dice
    // In real app, action bar sets state that triggers this
    useEffect(() => {
        // Just an example sync 
        if (turnPhase === TURN_PHASE.PRE_ROLL) {
            // Need a way to trigger roll animation from ActionBar click
            // For now, this logic will be refined
        }
    }, [turnPhase]);

    if (gamePhase !== GAME_PHASE.PLAYING) return null;

    return (
        <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
            {/* The 3D Game Board */}
            <Board />
            
            {/* 3D Physics Dice Overlay */}
            <DiceScene rolling={isRolling} values={diceValues} onRollComplete={() => setIsRolling(false)} />
            
            {/* 2D HUD (Player Panels, Log, Action Bar) */}
            <GameHUD />

            {/* Modals overlay */}
            <PropertyModal />
            <EventCardModal />
            <TradeModal />
        </div>
    );
};

export default GamePage;
