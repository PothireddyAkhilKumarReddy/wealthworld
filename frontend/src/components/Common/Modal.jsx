import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Common.module.css';
import GlassPanel from './GlassPanel';

const Modal = ({ isOpen, onClose, title, children, footer, size = 'default' }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.modalOverlay} onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className={`${styles.modalContainer} ${styles[size]}`}
          >
            <GlassPanel heavy className={styles.modalContent}>
              {title && (
                <div className={styles.modalHeader}>
                  <h3>{title}</h3>
                  <button className={styles.closeButton} onClick={onClose}>×</button>
                </div>
              )}
              <div className={styles.modalBody}>
                {children}
              </div>
              {footer && (
                <div className={styles.modalFooter}>
                  {footer}
                </div>
              )}
            </GlassPanel>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
