import React from 'react';
import { motion } from 'framer-motion';
import styles from './Tile.module.css';

const TokenMarker = ({ player }) => (
  <motion.div
    layoutId={`token-${player.id}`}
    className={styles.token}
    style={{ backgroundColor: player.color?.hex || '#ccc' }}
    initial={{ scale: 0 }}
    animate={{ scale: 1, y: [0, -5, 0] }}
    transition={{ duration: 0.3 }}
  >
    {player.avatar}
  </motion.div>
);

export default TokenMarker;
