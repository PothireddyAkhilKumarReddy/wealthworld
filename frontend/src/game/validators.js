import { TILE_TYPE, GAME_DEFAULTS } from '../data/constants';
import { smallMapGroups } from '../data/smallMap';
import { bigMapGroups } from '../data/bigMap';

// Get properties of a specific group
export const getGroupProperties = (groupColor, mapConfig, mapId) => {
    const groups = mapId === 'small' ? smallMapGroups : bigMapGroups;
    return groups[groupColor] || [];
};

// Check if player owns all properties in a group (Monopoly)
export const hasMonopoly = (playerId, groupColor, store) => {
    const { mapConfig, roomConfig, properties } = store;
    const mapId = roomConfig.mapSize; // 'small' or 'big'
    
    const groupTileIds = getGroupProperties(groupColor, mapConfig, mapId);
    if (groupTileIds.length === 0) return false;
    
    return groupTileIds.every(tileId => properties[tileId].ownerId === playerId);
};

// Calculate current rent for a property
export const calculateRent = (tileId, store) => {
    const { mapConfig, properties, diceValues, players } = store;
    const tile = mapConfig.find(t => t.id === tileId);
    const propertyState = properties[tileId];
    const ownerId = propertyState.ownerId;
    
    if (!ownerId || propertyState.mortgage) return 0;
    
    const owner = players.find(p => p.id === ownerId);
    
    if (tile.type === TILE_TYPE.PROPERTY) {
        // Base rent, monopolies, houses, hotels
        if (propertyState.hotel) return tile.rent[5];
        if (propertyState.houses > 0) return tile.rent[propertyState.houses];
        
        // No houses, check if monopoly
        if (hasMonopoly(ownerId, tile.group, store)) {
            return tile.rent[0] * 2;
        }
        return tile.rent[0];
        
    } else if (tile.type === TILE_TYPE.AIRPORT) {
        // Count airports owned by owner
        const ownedAirportsCount = owner.properties.filter(id => {
            const t = mapConfig.find(m => m.id === id);
            return t && t.type === TILE_TYPE.AIRPORT;
        }).length;
        
        // 1=25, 2=50, 3=100, 4=200
        if (ownedAirportsCount === 1) return 25;
        if (ownedAirportsCount === 2) return 50;
        if (ownedAirportsCount === 3) return 100;
        if (ownedAirportsCount === 4) return 200;
        return 0;
        
    } else if (tile.type === TILE_TYPE.UTILITY) {
        const ownedUtilitiesCount = owner.properties.filter(id => {
            const t = mapConfig.find(m => m.id === id);
            return t && t.type === TILE_TYPE.UTILITY;
        }).length;
        
        const diceTotal = diceValues[0] + diceValues[1];
        if (ownedUtilitiesCount === 1) return diceTotal * 4;
        if (ownedUtilitiesCount === 2) return diceTotal * 10;
        return 0;
    }
    
    return 0;
};

// Can a player build a house on this tile?
export const canBuildHouse = (playerId, tileId, store) => {
    const { mapConfig, properties, roomConfig, players, availableHouses } = store;
    const tile = mapConfig.find(t => t.id === tileId);
    const propertyState = properties[tileId];
    const player = players.find(p => p.id === playerId);
    
    // Basic checks
    if (!tile || tile.type !== TILE_TYPE.PROPERTY) return false;
    if (propertyState.ownerId !== playerId) return false;
    if (propertyState.hotel || propertyState.houses >= GAME_DEFAULTS.MAX_HOUSES) return false;
    if (player.money < tile.housePrice) return false;
    if (availableHouses <= 0) return false; // Bank has no houses to sell
    
    // Must own full color group
    if (!hasMonopoly(playerId, tile.group, store)) return false;
    
    // No properties in group can be mortgaged
    const mapId = roomConfig.mapSize;
    const groupTileIds = getGroupProperties(tile.group, mapConfig, mapId);
    const anyMortgaged = groupTileIds.some(id => properties[id].mortgaged);
    if (anyMortgaged) return false;
    
    // Even building rule
    if (roomConfig.evenBuilding) {
        const currentHouses = propertyState.houses;
        const otherHouses = groupTileIds
            .filter(id => id !== tileId)
            .map(id => properties[id].houses);
        
        // If any other property in group has fewer houses, we can't build here yet
        for (let count of otherHouses) {
            if (count < currentHouses) return false;
        }
    }
    
    return true;
};

// Can a player build a hotel on this tile?
export const canBuildHotel = (playerId, tileId, store) => {
    const { mapConfig, properties, roomConfig, players, availableHotels } = store;
    const tile = mapConfig.find(t => t.id === tileId);
    const propertyState = properties[tileId];
    const player = players.find(p => p.id === playerId);
    
    // Basic checks
    if (!tile || tile.type !== TILE_TYPE.PROPERTY) return false;
    if (propertyState.ownerId !== playerId) return false;
    if (propertyState.hotel) return false;
    if (propertyState.houses < GAME_DEFAULTS.MAX_HOUSES) return false; // Needs max houses first
    if (player.money < tile.hotelPrice) return false;
    if (availableHotels <= 0) return false; // Bank has no hotels to sell
    
    // Must own full color group
    if (!hasMonopoly(playerId, tile.group, store)) return false;
    
    // No properties in group can be mortgaged
    const mapId = roomConfig.mapSize;
    const groupTileIds = getGroupProperties(tile.group, mapConfig, mapId);
    const anyMortgaged = groupTileIds.some(id => properties[id].mortgaged);
    if (anyMortgaged) return false;
    
    // Even building rule (all other properties must also have max houses or hotel)
    if (roomConfig.evenBuilding) {
        const otherProperties = groupTileIds
            .filter(id => id !== tileId)
            .map(id => properties[id]);
        
        for (let other of otherProperties) {
            if (!other.hotel && other.houses < GAME_DEFAULTS.MAX_HOUSES) return false;
        }
    }
    
    return true;
};
