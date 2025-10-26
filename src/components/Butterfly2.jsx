import React, {useEffect, useRef} from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

export function Butterfly2(props) {
    const group = useRef()
    const { nodes, materials, animations } = useGLTF('/models/butterfly2.glb');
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
            <group name="Sketchfab_Scene">
                <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]} scale={20.235}>
                    <group name="root">
                        <group name="GLTF_SceneRootNode" rotation={[Math.PI / 2, 0, 0]}>
                            <group name="Armature_63" scale={0.05}>
                                <group name="GLTF_created_0">
                                    <primitive object={nodes.GLTF_created_0_rootJoint} />
                                    <skinnedMesh
                                        name="Object_7"
                                        geometry={nodes.Object_7.geometry}
                                        material={materials.UlyssesButterfly_mat}
                                        skeleton={nodes.Object_7.skeleton}
                                    />
                                    <group name="UlyssesButterfly_62" />
                                </group>
                            </group>
                        </group>
                    </group>
                </group>
            </group>
        </group>
    )
}

useGLTF.preload('/models/butterfly2.glb')
