import React, { useState } from 'react';
import Modal from '../Common/Modal';
import Button from '../Common/Button';
import useGameStore from '../../stores/gameStore';

const TradeModal = () => {
    const activeModal = useGameStore(state => state.activeModal);
    const setActiveModal = useGameStore(state => state.setActiveModal);
    const players = useGameStore(state => state.players);
    const currentPlayerIndex = useGameStore(state => state.currentPlayerIndex);
    const mapConfig = useGameStore(state => state.mapConfig);

    const [offerMoney, setOfferMoney] = useState(0);
    const [requestMoney, setRequestMoney] = useState(0);
    const [tradeType, setTradeType] = useState('direct'); // 'direct' or 'open'

    if (!activeModal || activeModal.type !== 'trade') return null;

    const handleClose = () => setActiveModal(null);

    const handleSubmit = () => {
        // Implement trade logic submission here
        console.log("Trade proposed:", { type: tradeType, offerMoney, requestMoney });
        handleClose();
    };

    const footer = (
        <>
            <Button variant="default" onClick={handleClose}>Cancel</Button>
            <Button variant="success" onClick={handleSubmit}>Propose Trade</Button>
        </>
    );

    return (
        <Modal 
            isOpen={true} 
            onClose={handleClose}
            title="Trading Marketplace"
            size="large"
            footer={footer}
        >
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <Button 
                    variant={tradeType === 'direct' ? 'primary' : 'default'} 
                    onClick={() => setTradeType('direct')}
                >
                    Direct Trade (1-on-1)
                </Button>
                <Button 
                    variant={tradeType === 'open' ? 'primary' : 'default'} 
                    onClick={() => setTradeType('open')}
                >
                    Open Market (To All)
                </Button>
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
                {/* Your Offerings */}
                <div style={{ flex: 1, padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <h4>You Offer</h4>
                    <div style={{ margin: '15px 0' }}>
                        <label>Money (WC): </label>
                        <input 
                            type="number" 
                            value={offerMoney}
                            onChange={(e) => setOfferMoney(Number(e.target.value))}
                            style={{ width: '100px', marginLeft: '10px', background: 'transparent', color: 'white', border: '1px solid #555', padding: '5px' }}
                        />
                    </div>
                    <div>
                        <p style={{ color: '#aaa', fontSize: '0.8rem' }}>Select properties from board to add to offer.</p>
                        {/* Placeholder for selected properties to offer */}
                    </div>
                </div>

                {/* You Request */}
                <div style={{ flex: 1, padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <h4>You Request {tradeType === 'direct' ? '(from target player)' : '(from anyone)'}</h4>
                    <div style={{ margin: '15px 0' }}>
                        <label>Money (WC): </label>
                        <input 
                            type="number" 
                            value={requestMoney}
                            onChange={(e) => setRequestMoney(Number(e.target.value))}
                            style={{ width: '100px', marginLeft: '10px', background: 'transparent', color: 'white', border: '1px solid #555', padding: '5px' }}
                        />
                    </div>
                    <div>
                        <p style={{ color: '#aaa', fontSize: '0.8rem' }}>Select properties from board to request.</p>
                        {/* Placeholder for selected properties to request */}
                    </div>
                </div>
            </div>
            
            {tradeType === 'open' && (
                <div style={{ marginTop: '15px', color: 'var(--secondary)', fontSize: '0.9rem' }}>
                    * This offer will be visible to all players. Anyone can accept or counter-offer during your turn.
                </div>
            )}
        </Modal>
    );
};

export default TradeModal;
