import React, { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

export const ButterflyModel = '/models/butterfly.glb'

export function Butterfly1(props) {
    const group = useRef()
    const { nodes, materials, animations } = useGLTF(ButterflyModel)
    const { actions } = useAnimations(animations, group);

    useEffect(() => {
        if (!actions) return
        const values = Object.values(actions)
        if (values.length > 0) {
            values[0]?.reset().play()
        }
        return () => {
            values.forEach(a => a?.stop && a.stop())
        }
    }, [actions])

    return (
        <group ref={group} {...props} dispose={null}>
            <group rotation={[-Math.PI / 2, 0, 0]}>
                <group rotation={[Math.PI / 2, 0, 0]}>
                    <primitive object={nodes.GLTF_created_0_rootJoint} />
                    <skinnedMesh geometry={nodes.Object_7.geometry}  material={materials.Wings}            skeleton={nodes.Object_7.skeleton} />
                    <skinnedMesh geometry={nodes.Object_9.geometry}  material={materials.Wings}            skeleton={nodes.Object_9.skeleton} />
                    <skinnedMesh geometry={nodes.Object_11.geometry} material={materials['Material.001']} skeleton={nodes.Object_11.skeleton} />
                </group>
            </group>
        </group>
    )
}

useGLTF.preload(ButterflyModel)