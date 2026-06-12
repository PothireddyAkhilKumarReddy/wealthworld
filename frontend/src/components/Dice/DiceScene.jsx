import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics, usePlane } from '@react-three/cannon';
import { Environment } from '@react-three/drei';
import Dice3D from './Dice3D';
import styles from './Dice.module.css';

// Floor plane for physics
const Floor = () => {
    const [ref] = usePlane(() => ({
        rotation: [-Math.PI / 2, 0, 0],
        position: [0, -0.5, 0],
        material: { friction: 0.1, restitution: 0.5 }
    }));
    // Invisible plane, just for collision
    return <mesh ref={ref} visible={false}><planeGeometry args={[100, 100]} /></mesh>;
};

// Walls to keep dice on screen
const Walls = () => {
    usePlane(() => ({ position: [0, 0, -4], rotation: [0, 0, 0] })); // back
    usePlane(() => ({ position: [0, 0, 4], rotation: [0, Math.PI, 0] })); // front
    usePlane(() => ({ position: [-4, 0, 0], rotation: [0, Math.PI / 2, 0] })); // left
    usePlane(() => ({ position: [4, 0, 0], rotation: [0, -Math.PI / 2, 0] })); // right
    return null;
};

const DiceScene = ({ rolling, values, onRollComplete }) => {
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (rolling) {
            setIsAnimating(true);
            // Auto complete after animation ends
            const timer = setTimeout(() => {
                setIsAnimating(false);
                if (onRollComplete) onRollComplete();
            }, 1200);
            return () => clearTimeout(timer);
        }
    }, [rolling, onRollComplete]);

    if (!rolling && !isAnimating) return null;

    return (
        <div className={styles.diceWrapper}>
            <div className={styles.diceOverlay} />
            <Canvas shadows camera={{ position: [0, 5, 5], fov: 40 }}>
                <ambientLight intensity={0.5} />
                <directionalLight 
                    position={[5, 10, 5]} 
                    castShadow 
                    intensity={1.5}
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                />
                <Environment preset="city" />
                <Physics gravity={[0, -30, 0]}>
                    <Dice3D 
                        position={[-0.8, 2, 0]} 
                        rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]} 
                        isRolling={isAnimating} 
                        targetValue={values[0]} 
                    />
                    <Dice3D 
                        position={[0.8, 2, 0]} 
                        rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]} 
                        isRolling={isAnimating} 
                        targetValue={values[1]} 
                    />
                    <Floor />
                    <Walls />
                </Physics>
            </Canvas>
        </div>
    );
};

export default DiceScene;
