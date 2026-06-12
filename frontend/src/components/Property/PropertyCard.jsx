import React from 'react';
import styles from './Property.module.css';
import { GROUP_COLORS, TILE_TYPE } from '../../data/constants';

const PropertyCard = ({ tileData }) => {
    if (!tileData) return null;

    if (tileData.type === TILE_TYPE.PROPERTY) {
        return (
            <div className={styles.card}>
                <div 
                    className={styles.cardHeader} 
                    style={{ backgroundColor: GROUP_COLORS[tileData.group] || '#ccc' }}
                >
                    <div>TITLE DEED</div>
                    <div className={styles.title}>{tileData.name}</div>
                    {tileData.country} {tileData.flag}
                </div>
                
                <div className={styles.content}>
                    <div className={styles.rentRow}>
                        <span>Rent</span>
                        <span>{tileData.rent[0]} WC</span>
                    </div>
                    <div className={styles.rentRow}>
                        <span>Rent with color set</span>
                        <span>{tileData.rent[0] * 2} WC</span>
                    </div>
                    
                    <div className={styles.divider} />
                    
                    <div className={styles.rentRow}><span>With 1 House</span><span>{tileData.rent[1]} WC</span></div>
                    <div className={styles.rentRow}><span>With 2 Houses</span><span>{tileData.rent[2]} WC</span></div>
                    <div className={styles.rentRow}><span>With 3 Houses</span><span>{tileData.rent[3]} WC</span></div>
                    <div className={styles.rentRow}><span>With 4 Houses</span><span>{tileData.rent[4]} WC</span></div>
                    
                    <div className={styles.divider} />
                    
                    <div className={styles.rentRow}>
                        <span>With HOTEL</span>
                        <span>{tileData.rent[5]} WC</span>
                    </div>
                    
                    <div className={styles.divider} />
                    
                    <div className={styles.smallPrint}>
                        <div>Mortgage Value: {tileData.mortgage} WC</div>
                        <div>Houses cost {tileData.housePrice} WC each</div>
                        <div>Hotels, {tileData.housePrice} WC plus 4 houses</div>
                    </div>
                </div>
            </div>
        );
    }

    if (tileData.type === TILE_TYPE.AIRPORT) {
        return (
            <div className={styles.card}>
                <div className={styles.cardHeader} style={{ backgroundColor: '#555' }}>
                    <div style={{ fontSize: '2rem' }}>✈️</div>
                    <div className={styles.title}>{tileData.name}</div>
                </div>
                <div className={styles.content}>
                    <div className={styles.rentRow}><span>Rent</span><span>25 WC</span></div>
                    <div className={styles.rentRow}><span>If 2 are owned</span><span>50 WC</span></div>
                    <div className={styles.rentRow}><span>If 3 are owned</span><span>100 WC</span></div>
                    <div className={styles.rentRow}><span>If 4 are owned</span><span>200 WC</span></div>
                    <div className={styles.divider} />
                    <div className={styles.smallPrint}>Mortgage Value: {tileData.mortgage} WC</div>
                </div>
            </div>
        );
    }
    
    if (tileData.type === TILE_TYPE.UTILITY) {
        return (
            <div className={styles.card}>
                <div className={styles.cardHeader} style={{ backgroundColor: '#333' }}>
                    <div style={{ fontSize: '2rem' }}>{tileData.icon}</div>
                    <div className={styles.title}>{tileData.name}</div>
                </div>
                <div className={styles.content}>
                    <p style={{marginBottom: '10px'}}>
                        If one "Utility" is owned, rent is 4 times amount shown on dice.
                    </p>
                    <p>
                        If both "Utilities" are owned, rent is 10 times amount shown on dice.
                    </p>
                    <div className={styles.divider} />
                    <div className={styles.smallPrint}>Mortgage Value: {tileData.mortgage} WC</div>
                </div>
            </div>
        );
    }

    return null;
};

export default PropertyCard;
