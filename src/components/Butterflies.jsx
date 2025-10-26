import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useGLTF, useAnimations } from '@react-three/drei'

export function Butterflies(props) {
    const group = useRef()
    const { nodes, materials, animations, scene } = useGLTF('/models/butterflies.glb')
    const { actions } = useAnimations(animations, group)

    // 1) Animasyonu başlat
    useEffect(() => {
        const vals = Object.values(actions ?? {})
        vals[0]?.reset().play()
        return () => vals.forEach(a => a?.stop && a.stop())
    }, [actions])

    useEffect(() => {
        const ORANGE = '#FF8FB3' // pembe
        const BLUE   = '#9FA9FF' // lavanta

        scene.traverse(o => {
            if (!o.isMesh) return
            const mats = Array.isArray(o.material) ? o.material : [o.material]

            const patched = mats.map((m) => {
                if (!m) return m
                const nm = m.clone()
                // Bu iki satır “solukluk” sebebini çözer:
                if (nm.map) nm.map = null         // dokuyu kapat
                nm.vertexColors = false           // vertex color varsa devre dışı
                // İstediğin canlı renk
                if (m.name === 'BLy_Orange') nm.color.set(ORANGE)
                if (m.name === 'BFly_Blue')   nm.color.set(BLUE)
                // Kanatlar için iki yüz de boyansın
                nm.side = THREE.DoubleSide
                // PBR ayarı: parlaklığın doğal görünmesi için
                nm.metalness = 0
                nm.roughness = 0.9
                if (o.isSkinnedMesh) nm.skinning = true
                nm.needsUpdate = true
                return nm
            })

            o.material = Array.isArray(o.material) ? patched : patched[0]
        })
    }, [scene])
    return (
        <group ref={group} {...props} dispose={null}>
            <group name="Sketchfab_Scene">
                <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
                    <group name="e0532d094a4b437680e8f0cc33c1891ffbx" rotation={[Math.PI / 2, 0, 0]}>
                        <group name="Object_2">
                            <group name="RootNode">
                                <group name="Body" position={[0, -45.038, 0]} rotation={[-0.534, 0, 0]}>
                                    <mesh
                                        name="0"
                                        geometry={nodes['0'].geometry}
                                        material={materials.BLy_Orange}
                                        morphTargetDictionary={nodes['0'].morphTargetDictionary}
                                        morphTargetInfluences={nodes['0'].morphTargetInfluences}
                                    />
                                </group>
                                <group name="Wings_Side1_Wings_Side1" position={[0, -45.038, 0]} rotation={[-0.534, 0, 0]}>
                                    <mesh
                                        name="1"
                                        geometry={nodes['1'].geometry}
                                        material={materials.BLy_Orange}
                                        morphTargetDictionary={nodes['1'].morphTargetDictionary}
                                        morphTargetInfluences={nodes['1'].morphTargetInfluences}
                                    />
                                </group>
                                <group name="Wings_Top1_Wings_Top1" position={[0, -45.038, 0]} rotation={[-0.534, 0, 0]}>
                                    <mesh
                                        name="2"
                                        geometry={nodes['2'].geometry}
                                        material={materials.BLy_Orange}
                                        morphTargetDictionary={nodes['2'].morphTargetDictionary}
                                        morphTargetInfluences={nodes['2'].morphTargetInfluences}
                                    />
                                </group>
                                <group name="group" />
                                <group name="group1" position={[129.702, 43.256, 0]}>
                                    <group name="pasted__Body" position={[0, 0, 47.619]} rotation={[-0.349, 0, 0]}>
                                        <mesh
                                            name="3"
                                            geometry={nodes['3'].geometry}
                                            material={materials.BFly_Blue}
                                            morphTargetDictionary={nodes['3'].morphTargetDictionary}
                                            morphTargetInfluences={nodes['3'].morphTargetInfluences}
                                        />
                                    </group>
                                    <group name="pasted__Wings_Side1_Wings_Side1" position={[0, 0, 47.619]} rotation={[-0.349, 0, 0]}>
                                        <mesh
                                            name="4"
                                            geometry={nodes['4'].geometry}
                                            material={materials.BFly_Blue}
                                            morphTargetDictionary={nodes['4'].morphTargetDictionary}
                                            morphTargetInfluences={nodes['4'].morphTargetInfluences}
                                        />
                                    </group>
                                    <group name="pasted__Wings_Top1_Wings_Top1" position={[0, 0, 47.619]} rotation={[-0.349, 0, 0]}>
                                        <mesh
                                            name="5"
                                            geometry={nodes['5'].geometry}
                                            material={materials.BFly_Blue}
                                            morphTargetDictionary={nodes['5'].morphTargetDictionary}
                                            morphTargetInfluences={nodes['5'].morphTargetInfluences}
                                        />
                                    </group>
                                </group>
                                {/* ... kalan gruplar aynı */}
                            </group>
                        </group>
                    </group>
                </group>
            </group>
        </group>
    )
}
useGLTF.preload('/models/butterflies.glb')