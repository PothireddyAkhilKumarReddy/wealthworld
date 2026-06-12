import useGameStore from '../stores/gameStore';
import { TURN_PHASE, TILE_TYPE, GAME_DEFAULTS } from '../data/constants';

// Roll two 6-sided dice
export const rollDice = () => {
    return [
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1
    ];
};

// Handle ending the turn
export const endTurn = () => {
    const store = useGameStore.getState();
    const { players, currentPlayerIndex, doublesCount } = store;
    const player = players[currentPlayerIndex];

    if (player.bankrupt) {
        // Find next non-bankrupt player
        moveToNextPlayer(store);
        return;
    }

    if (doublesCount > 0 && !player.inJail) {
        // Player rolled doubles and isn't in jail, so they roll again
        store.setTurnPhase(TURN_PHASE.PRE_ROLL);
        store.addLog(`${player.name} gets another turn for rolling doubles!`, 'system');
    } else {
        moveToNextPlayer(store);
    }
};

const moveToNextPlayer = (store) => {
    let nextIndex = (store.currentPlayerIndex + 1) % store.players.length;
    // Skip bankrupt players
    while (store.players[nextIndex].bankrupt) {
        nextIndex = (nextIndex + 1) % store.players.length;
    }

    store.setCurrentPlayerIndex(nextIndex);
    store.setDoublesCount(0);
    store.setTurnPhase(TURN_PHASE.PRE_ROLL);
    store.addLog(`It is now ${store.players[nextIndex].name}'s turn.`, 'system');
};

// Moving a player
export const movePlayer = (steps) => {
    const store = useGameStore.getState();
    const { players, currentPlayerIndex, mapConfig, roomConfig } = store;
    const player = players[currentPlayerIndex];
    
    let newPos = player.position + steps;
    const maxTiles = mapConfig.length;
    let passGo = false;
    
    if (newPos >= maxTiles) {
        newPos = newPos % maxTiles;
        passGo = true;
    } else if (newPos < 0) {
        newPos = maxTiles + newPos; // For moving backward
    }

    const updates = { position: newPos };
    
    if (passGo) {
        const goSalary = roomConfig.goSalary || GAME_DEFAULTS.GO_SALARY; // fallback to 300
        updates.money = player.money + goSalary;
        store.addLog(`${player.name} passed GO and collected ${goSalary} WC!`, 'success');
    }

    store.updatePlayer(player.id, updates);
    return newPos;
};

// Jail logic
export const sendToJail = (playerId) => {
    const store = useGameStore.getState();
    const { mapConfig } = store;
    
    // Find jail tile index
    const jailTileIndex = mapConfig.findIndex(t => t.type === TILE_TYPE.JAIL);
    
    store.updatePlayer(playerId, {
        position: jailTileIndex,
        inJail: true,
        jailTurns: 0
    });
    
    store.setDoublesCount(0);
    store.setTurnPhase(TURN_PHASE.POST_ACTION);
    
    const player = store.players.find(p => p.id === playerId);
    store.addLog(`${player.name} was sent to Jail!`, 'danger');
};
