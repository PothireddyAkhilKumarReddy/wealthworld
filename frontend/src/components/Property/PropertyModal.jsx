import React from 'react';
import Modal from '../Common/Modal';
import PropertyCard from './PropertyCard';
import Button from '../Common/Button';
import useGameStore from '../../stores/gameStore';
import { buyProperty, passProperty } from '../../game/actions';

const PropertyModal = () => {
    const activeModal = useGameStore(state => state.activeModal);
    const setActiveModal = useGameStore(state => state.setActiveModal);
    const mapConfig = useGameStore(state => state.mapConfig);
    const players = useGameStore(state => state.players);
    const currentPlayerIndex = useGameStore(state => state.currentPlayerIndex);

    if (!activeModal || activeModal.type !== 'buy') return null;

    const tileId = activeModal.data.tileId;
    const tileData = mapConfig.find(t => t.id === tileId);
    const currentPlayer = players[currentPlayerIndex];

    const handleBuy = () => buyProperty(currentPlayer.id, tileId);
    const handlePass = () => passProperty(tileId);

    const footer = (
        <>
            <Button variant="danger" onClick={handlePass}>Pass / Auction</Button>
            <Button variant="success" onClick={handleBuy} disabled={currentPlayer.money < tileData.price}>
                Buy for {tileData.price} WC
            </Button>
        </>
    );

    return (
        <Modal 
            isOpen={true} 
            onClose={handlePass} // Passing on close
            title={`Unowned Property`}
            footer={footer}
        >
            <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                <PropertyCard tileData={tileData} />
            </div>
        </Modal>
    );
};

export default PropertyModal;
