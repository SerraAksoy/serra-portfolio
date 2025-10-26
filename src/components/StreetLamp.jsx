import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export function StreetLamp(props) {
    const { nodes, materials } = useGLTF('/models/street_lamp.glb')
    return (
        <group {...props} dispose={null}>
            <mesh
                geometry={nodes.Object_4.geometry}
                material={materials['Material.003']}
                scale={[0.614, 0.289, 0.57]}
            />
        </group>
    )
}

useGLTF.preload('/models/street_lamp.glb')