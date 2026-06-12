import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBox } from '@react-three/cannon';
import * as THREE from 'three';

const Dice3D = ({ position, rotation, isRolling, targetValue }) => {
    const [ref, api] = useBox(() => ({
        mass: 1,
        position,
        rotation,
        args: [1, 1, 1],
        material: { friction: 0.1, restitution: 0.5 }
    }));

    useEffect(() => {
        if (isRolling) {
            // Apply random forces to roll
            api.velocity.set((Math.random() - 0.5) * 10, 10, (Math.random() - 0.5) * 10);
            api.angularVelocity.set((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20);
            
            // Timeout to force specific face up (targetValue) after physics settle
            setTimeout(() => {
                api.velocity.set(0, 0, 0);
                api.angularVelocity.set(0, 0, 0);
                
                // Set rotation based on target value
                // Faces: 1: front, 2: top, 3: right, 4: left, 5: bottom, 6: back
                const rotations = {
                    1: [0, 0, 0], // front
                    2: [-Math.PI/2, 0, 0], // top
                    3: [0, -Math.PI/2, 0], // right
                    4: [0, Math.PI/2, 0], // left
                    5: [Math.PI/2, 0, 0], // bottom
                    6: [0, Math.PI, 0] // back
                };
                
                const rot = rotations[targetValue] || [0, 0, 0];
                api.rotation.set(...rot);
                api.position.set(position[0], 0.5, position[2]); // Rest on plane
            }, 1000); // 1s roll time
        }
    }, [isRolling, targetValue, api, position]);

    const dotGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.02, 16);
    const dotMaterial = new THREE.MeshStandardMaterial({ color: '#1a1a1a' });

    // Function to create dots
    const createDots = (count, coords) => {
        return coords.slice(0, count).map((pos, i) => (
            <mesh 
                key={i} 
                position={pos}
                geometry={dotGeometry}
                material={dotMaterial}
                rotation={pos[1] > 0 || pos[1] < 0 ? [0,0,0] : (pos[0] ? [0,0,Math.PI/2] : [Math.PI/2,0,0])}
            />
        ));
    };

    return (
        <mesh ref={ref} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} metalness={0.1} />
            
            {/* Draw dots manually for simple representation */}
            <mesh position={[0, 0, 0.51]} rotation={[Math.PI/2, 0, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 0.05, 16]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>
        </mesh>
    );
};

export default Dice3D;
