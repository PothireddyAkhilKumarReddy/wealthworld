import useGameStore from '../stores/gameStore';
import { TILE_TYPE, GAME_DEFAULTS, TURN_PHASE } from '../data/constants';
import { canBuildHouse, canBuildHotel } from './validators';
import { endTurn } from './engine';

// Buying an unowned property
export const buyProperty = (playerId, tileId) => {
    const store = useGameStore.getState();
    const { players, mapConfig, properties } = store;
    
    const player = players.find(p => p.id === playerId);
    const tile = mapConfig.find(t => t.id === tileId);
    
    if (!player || !tile || !tile.price) return false;
    
    // Check if player has enough money
    if (player.money < tile.price) {
        store.addLog(`${player.name} cannot afford ${tile.name}.`, 'danger');
        return false;
    }
    
    // Deduct money 
    store.updatePlayer(playerId, {
        money: player.money - tile.price,
        properties: [...player.properties, tileId]
    });
    
    // Set ownership
    store.updateProperty(tileId, { ownerId: playerId });
    
    store.addLog(`${player.name} bought ${tile.name} for ${tile.price} WC.`, 'success');
    store.setActiveModal(null);
    store.setTurnPhase(TURN_PHASE.POST_ACTION);
    return true;
};

// Pass on buying property (triggers auction if enabled)
export const passProperty = (tileId) => {
    const store = useGameStore.getState();
    const { roomConfig, mapConfig } = store;
    const tile = mapConfig.find(t => t.id === tileId);

    store.setActiveModal(null);
    store.setTurnPhase(TURN_PHASE.POST_ACTION);

    if (roomConfig.auctionMode) {
        // Trigger auction logic here (TODO for later or Phase 2)
        store.addLog(`${tile.name} goes to auction!`, 'info');
        // For now, in local play without full auction UI, just skip
    } else {
        store.addLog(`Passed on buying ${tile.name}.`, 'info');
    }
};

// Pay rent to another player
export const payRent = (payerId, ownerId, amount) => {
    const store = useGameStore.getState();
    const { players } = store;
    
    const payer = players.find(p => p.id === payerId);
    const owner = players.find(p => p.id === ownerId);
    
    if (!payer || !owner) return false;
    
    // Handle bankruptcy potential if payer.money < amount
    if (payer.money < amount) {
        // Not enough money, force mortgage/trade/bankrupt
        // For now: take all money and bankrupt
        // In real game: prompt player to raise funds
        store.addLog(`${payer.name} doesn't have enough to pay rent to ${owner.name}! Need ${amount} WC.`, 'danger');
        // Temporary simplistic handling
        store.updatePlayer(payerId, { money: 0 });
        store.updatePlayer(ownerId, { money: owner.money + payer.money });
        handleBankruptcy(payerId, ownerId);
        return false;
    }
    
    store.updatePlayer(payerId, { money: payer.money - amount });
    store.updatePlayer(ownerId, { money: owner.money + amount });
    
    store.addLog(`${payer.name} paid ${amount} WC rent to ${owner.name}.`, 'danger');
    return true;
};

export const handleBankruptcy = (bankruptPlayerId, creditorId) => {
    const store = useGameStore.getState();
    const { players, properties } = store;
    
    const bankruptPlayer = players.find(p => p.id === bankruptPlayerId);
    
    store.updatePlayer(bankruptPlayerId, { bankrupt: true });
    store.addLog(`${bankruptPlayer.name} has gone BANKRUPT!`, 'danger');

    // Transfer properties to creditor, or bank if no creditor
    bankruptPlayer.properties.forEach(tileId => {
        if (creditorId) {
            store.updateProperty(tileId, { ownerId: creditorId });
            store.updatePlayer(creditorId, { 
                properties: [...store.players.find(p=>p.id===creditorId).properties, tileId] 
            });
        } else {
            // Return to bank (reset)
            store.updateProperty(tileId, { ownerId: null, houses: 0, hotel: false, mortgaged: false });
        }
    });
};

// Build a house
export const buildHouse = (playerId, tileId) => {
    const store = useGameStore.getState();
    const { mapConfig, properties, players, roomConfig } = store;
    
    if (!canBuildHouse(playerId, tileId, store)) return false;
    
    const tile = mapConfig.find(t => t.id === tileId);
    const propertyState = properties[tileId];
    const player = players.find(p => p.id === playerId);
    
    // Deduct cost and add house
    store.updatePlayer(playerId, { money: player.money - tile.housePrice });
    store.updateProperty(tileId, { houses: propertyState.houses + 1 });
    
    useGameStore.setState(state => ({ availableHouses: state.availableHouses - 1 }));
    store.addLog(`${player.name} built a house on ${tile.name} for ${tile.housePrice} WC.`, 'success');
    return true;
};
