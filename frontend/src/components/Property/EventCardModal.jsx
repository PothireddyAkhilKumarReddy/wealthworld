import React from 'react';
import Modal from '../Common/Modal';
import Button from '../Common/Button';
import styles from './Property.module.css';
import useGameStore from '../../stores/gameStore';
import { TURN_PHASE } from '../../data/constants';

const EventCardModal = () => {
    const activeModal = useGameStore(state => state.activeModal);
    const setActiveModal = useGameStore(state => state.setActiveModal);
    const turnPhase = useGameStore(state => state.turnPhase);
    const setTurnPhase = useGameStore(state => state.setTurnPhase);

    if (!activeModal || (activeModal.type !== 'chance' && activeModal.type !== 'chest')) return null;

    const card = activeModal.data.card;
    const isChance = activeModal.type === 'chance';

    const handleClose = () => {
        setActiveModal(null);
        // Normally the engine action would process the card effect here
        // then move phase. We'll simplify for UI flow:
        if (turnPhase === TURN_PHASE.ACTION) {
            setTurnPhase(TURN_PHASE.POST_ACTION);
        }
    };

    const footer = (
        <Button variant="primary" fullWidth onClick={handleClose}>
            Continue
        </Button>
    );

    return (
        <Modal 
            isOpen={true} 
            onClose={handleClose}
            footer={footer}
        >
            <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0' }}>
                <div className={`${styles.eventCard} ${isChance ? styles.chance : styles.chest}`}>
                    <div className={styles.eventIcon}>{card.icon}</div>
                    <div className={styles.eventType}>{isChance ? 'Chance' : 'Community Chest'}</div>
                    <div className={styles.eventTitle}>{card.title}</div>
                    <div className={styles.eventDesc}>{card.description}</div>
                </div>
            </div>
        </Modal>
    );
};

export default EventCardModal;
