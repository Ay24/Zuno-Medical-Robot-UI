import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

/**
 * 3D Interactive Body Model Component
 * Uses Three.js to render an interactive 3D human body model
 * Allows users to click on multiple body parts to select pain/rash locations
 * Supports surface area visualization for rashes
 */

const ThreeBodyModel = ({ isOpen, onClose, onSave, initialData = {} }) => {
    const mountRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const rendererRef = useRef(null);
    const controlsRef = useRef(null);
    const bodyPartsRef = useRef({});
    const raycasterRef = useRef(new THREE.Raycaster());
    const mouseRef = useRef(new THREE.Vector2());

    const [selectedRegions, setSelectedRegions] = useState(initialData.regions || []);
    const [painScale, setPainScale] = useState(initialData.painScale || 5);
    const [painType, setPainType] = useState(initialData.painType || 'dull');
    const [bodyType, setBodyType] = useState(initialData.type || 'pain');
    const [hoveredRegion, setHoveredRegion] = useState(null);
    const [viewAngle, setViewAngle] = useState('front');

    // Pain type options
    const PAIN_TYPE_OPTIONS = [
        { value: 'dull', label: '😐 Dull Ache', description: 'Constant, mild discomfort' },
        { value: 'sharp', label: '⚡ Sharp Pain', description: 'Sudden, intense pain' },
        { value: 'throbbing', label: '💓 Throbbing', description: 'Rhythmic, pulsing pain' },
        { value: 'burning', label: '🔥 Burning', description: 'Hot, searing sensation' },
        { value: 'tingling', label: '⚡ Tingling', description: 'Pins and needles feeling' },
        { value: 'numbness', label: '❄️ Numbness', description: 'Loss of sensation' },
        { value: 'cramping', label: '💪 Cramping', description: 'Muscle spasms' },
        { value: 'stiffness', label: '🦴 Stiffness', description: 'Reduced flexibility' }
    ];

    // Pain colors
    const PAIN_COLORS = {
        1: 0x90EE90, 2: 0x98FB98, 3: 0xFFFF00, 4: 0xFFA500, 5: 0xFF6347,
        6: 0xFF4500, 7: 0xFF0000, 8: 0xDC143C, 9: 0x8B0000, 10: 0x800000
    };

    // Body part definitions with positions
    const bodyPartDefinitions = {
        head: { position: [0, 7.5, 0], size: [0.8, 1, 0.8], label: 'Head' },
        neck: { position: [0, 6.5, 0], size: [0.4, 0.5, 0.4], label: 'Neck' },
        upperChest: { position: [0, 5.5, 0], size: [1.2, 1, 0.6], label: 'Upper Chest' },
        lowerChest: { position: [0, 4.5, 0], size: [1.2, 1, 0.6], label: 'Lower Chest' },
        abdomen: { position: [0, 3.5, 0], size: [1.1, 0.8, 0.5], label: 'Abdomen' },
        pelvis: { position: [0, 2.7, 0], size: [1.2, 0.6, 0.5], label: 'Pelvis' },
        leftShoulder: { position: [-1.2, 5.5, 0], size: [0.5, 0.5, 0.5], label: 'Left Shoulder' },
        leftUpperArm: { position: [-1.5, 4.5, 0], size: [0.4, 1.2, 0.4], label: 'Left Upper Arm' },
        leftElbow: { position: [-1.5, 3.3, 0], size: [0.35, 0.4, 0.35], label: 'Left Elbow' },
        leftForearm: { position: [-1.5, 2.3, 0], size: [0.35, 1, 0.35], label: 'Left Forearm' },
        leftHand: { position: [-1.5, 1.3, 0], size: [0.3, 0.6, 0.2], label: 'Left Hand' },
        rightShoulder: { position: [1.2, 5.5, 0], size: [0.5, 0.5, 0.5], label: 'Right Shoulder' },
        rightUpperArm: { position: [1.5, 4.5, 0], size: [0.4, 1.2, 0.4], label: 'Right Upper Arm' },
        rightElbow: { position: [1.5, 3.3, 0], size: [0.35, 0.4, 0.35], label: 'Right Elbow' },
        rightForearm: { position: [1.5, 2.3, 0], size: [0.35, 1, 0.35], label: 'Right Forearm' },
        rightHand: { position: [1.5, 1.3, 0], size: [0.3, 0.6, 0.2], label: 'Right Hand' },
        leftHip: { position: [-0.4, 2.2, 0], size: [0.5, 0.5, 0.5], label: 'Left Hip' },
        leftThigh: { position: [-0.4, 1.2, 0], size: [0.45, 1.2, 0.45], label: 'Left Thigh' },
        leftKnee: { position: [-0.4, 0.0, 0], size: [0.4, 0.4, 0.4], label: 'Left Knee' },
        leftCalf: { position: [-0.4, -1.0, 0], size: [0.35, 1, 0.35], label: 'Left Calf' },
        leftFoot: { position: [-0.4, -2.2, 0.2], size: [0.3, 0.4, 0.6], label: 'Left Foot' },
        rightHip: { position: [0.4, 2.2, 0], size: [0.5, 0.5, 0.5], label: 'Right Hip' },
        rightThigh: { position: [0.4, 1.2, 0], size: [0.45, 1.2, 0.45], label: 'Right Thigh' },
        rightKnee: { position: [0.4, 0.0, 0], size: [0.4, 0.4, 0.4], label: 'Right Knee' },
        rightCalf: { position: [0.4, -1.0, 0], size: [0.35, 1, 0.35], label: 'Right Calf' },
        rightFoot: { position: [0.4, -2.2, 0.2], size: [0.3, 0.4, 0.6], label: 'Right Foot' },
        upperBack: { position: [0, 5.5, -0.3], size: [1.2, 1, 0.01], label: 'Upper Back' },
        middleBack: { position: [0, 4.5, -0.3], size: [1.2, 1, 0.01], label: 'Middle Back' },
        lowerBack: { position: [0, 3.5, -0.25], size: [1.1, 0.8, 0.01], label: 'Lower Back' }
    };

    // Create body parts with overlay for rash visualization
    const createBodyParts = (scene) => {
        Object.keys(bodyPartDefinitions).forEach(partId => {
            const part = bodyPartDefinitions[partId];
            const geometry = new THREE.BoxGeometry(...part.size);
            const material = new THREE.MeshPhongMaterial({
                color: 0xffd7b5,
                transparent: true,
                opacity: 0.9,
                shininess: 30,
                side: THREE.DoubleSide
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(...part.position);
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            mesh.userData = { id: partId, label: part.label };

            const edges = new THREE.EdgesGeometry(geometry);
            const line = new THREE.LineSegments(
                edges,
                new THREE.LineBasicMaterial({ color: 0x000000, opacity: 0.2, transparent: true })
            );
            mesh.add(line);

            // Add surface overlay for rash visualization
            const overlayGeometry = new THREE.BoxGeometry(
                part.size[0] * 1.02,
                part.size[1] * 1.02,
                part.size[2] * 1.02
            );
            const overlayMaterial = new THREE.MeshBasicMaterial({
                color: 0xff0000,
                transparent: true,
                opacity: 0,
                side: THREE.DoubleSide,
                depthWrite: false
            });
            const overlayMesh = new THREE.Mesh(overlayGeometry, overlayMaterial);
            overlayMesh.visible = false;
            mesh.add(overlayMesh);
            mesh.userData.overlay = overlayMesh;

            scene.add(mesh);
            bodyPartsRef.current[partId] = mesh;
        });
    };

    // Update body part colors based on selection
    useEffect(() => {
        if (!bodyPartsRef.current || !sceneRef.current) return;

        const painColor = PAIN_COLORS[painScale] || 0xFF6347;
        const isRashMode = bodyType === 'rash';

        Object.keys(bodyPartsRef.current).forEach(partId => {
            const mesh = bodyPartsRef.current[partId];
            const overlay = mesh.userData.overlay;
            const isSelected = selectedRegions.includes(partId);
            const isHovered = hoveredRegion === partId;

            // Remove existing indicator if any
            if (mesh.userData.indicator) {
                mesh.remove(mesh.userData.indicator);
                mesh.userData.indicator = null;
            }

            if (isRashMode) {
                // Rash mode: Show surface area coverage with semi-transparent overlay
                if (isSelected) {
                    mesh.material.color.setHex(0xffd7b5);
                    mesh.material.opacity = 0.9;
                    mesh.material.emissive.setHex(0xff4444);
                    mesh.material.emissiveIntensity = 0.2;

                    if (overlay) {
                        overlay.visible = true;
                        overlay.material.color.setHex(0xff4444);
                        overlay.material.opacity = 0.4 + (painScale / 25);
                    }

                    // Add checkmark indicator
                    const indicatorGeometry = new THREE.SphereGeometry(0.15, 16, 16);
                    const indicatorMaterial = new THREE.MeshBasicMaterial({
                        color: 0x00ff00,
                        emissive: 0x00ff00,
                        emissiveIntensity: 0.5
                    });
                    const indicator = new THREE.Mesh(indicatorGeometry, indicatorMaterial);
                    const part = bodyPartDefinitions[partId];
                    indicator.position.set(0, part.size[1] / 2 + 0.3, 0);
                    mesh.add(indicator);
                    mesh.userData.indicator = indicator;
                } else if (isHovered) {
                    mesh.material.color.setHex(0xffddaa);
                    mesh.material.opacity = 0.8;
                    mesh.material.emissive.setHex(0xffaa00);
                    mesh.material.emissiveIntensity = 0.1;

                    if (overlay) {
                        overlay.visible = true;
                        overlay.material.opacity = 0.2;
                        overlay.material.color.setHex(0xffaa00);
                    }
                } else {
                    mesh.material.color.setHex(0xffd7b5);
                    mesh.material.opacity = 0.7;
                    mesh.material.emissive.setHex(0x000000);
                    mesh.material.emissiveIntensity = 0;

                    if (overlay) overlay.visible = false;
                }
            } else {
                // Pain mode: Show solid color indication
                if (overlay) overlay.visible = false;

                if (isSelected) {
                    mesh.material.color.setHex(painColor);
                    mesh.material.opacity = 0.9;
                    mesh.material.emissive.setHex(painColor);
                    mesh.material.emissiveIntensity = 0.4;

                    // Add checkmark indicator
                    const indicatorGeometry = new THREE.SphereGeometry(0.15, 16, 16);
                    const indicatorMaterial = new THREE.MeshBasicMaterial({
                        color: 0x00ff00,
                        emissive: 0x00ff00,
                        emissiveIntensity: 0.5
                    });
                    const indicator = new THREE.Mesh(indicatorGeometry, indicatorMaterial);
                    const part = bodyPartDefinitions[partId];
                    indicator.position.set(0, part.size[1] / 2 + 0.3, 0);
                    mesh.add(indicator);
                    mesh.userData.indicator = indicator;
                } else if (isHovered) {
                    mesh.material.color.setHex(0xffddaa);
                    mesh.material.opacity = 0.8;
                    mesh.material.emissive.setHex(0xffaa00);
                    mesh.material.emissiveIntensity = 0.2;
                } else {
                    mesh.material.color.setHex(0xffd7b5);
                    mesh.material.opacity = 0.7;
                    mesh.material.emissive.setHex(0x000000);
                    mesh.material.emissiveIntensity = 0;
                }
            }
        });
    }, [selectedRegions, hoveredRegion, painScale, bodyType]);

    // Initialize Three.js scene
    useEffect(() => {
        if (!isOpen || !mountRef.current) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf0f4f8);
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(
            50,
            mountRef.current.clientWidth / mountRef.current.clientHeight,
            0.1,
            1000
        );
        camera.position.set(0, 4, 12);
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        mountRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 5;
        controls.maxDistance = 20;
        controls.maxPolarAngle = Math.PI / 1.5;
        controlsRef.current = controls;

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 5);
        directionalLight.castShadow = true;
        scene.add(directionalLight);

        const backLight = new THREE.DirectionalLight(0xffffff, 0.4);
        backLight.position.set(-5, 5, -5);
        scene.add(backLight);

        createBodyParts(scene);

        const gridHelper = new THREE.GridHelper(20, 20, 0xcccccc, 0xeeeeee);
        gridHelper.position.y = -2.5;
        scene.add(gridHelper);

        const animate = () => {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            if (!mountRef.current) return;
            camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (mountRef.current && renderer.domElement) {
                mountRef.current.removeChild(renderer.domElement);
            }
            renderer.dispose();
            controls.dispose();
        };
    }, [isOpen]);

    // Handle mouse move for hover effect
    const handleMouseMove = useCallback((event) => {
        if (!mountRef.current || !cameraRef.current) return;

        const rect = mountRef.current.getBoundingClientRect();
        mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
        const intersects = raycasterRef.current.intersectObjects(Object.values(bodyPartsRef.current));

        if (intersects.length > 0) {
            const partId = intersects[0].object.userData.id;
            setHoveredRegion(partId);
            mountRef.current.style.cursor = 'pointer';
        } else {
            setHoveredRegion(null);
            mountRef.current.style.cursor = 'default';
        }
    }, []);

    // Handle click on body part - supports multiple selections
    const handleClick = useCallback((event) => {
        if (!mountRef.current || !cameraRef.current) return;

        event.stopPropagation();

        const rect = mountRef.current.getBoundingClientRect();
        mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
        const intersects = raycasterRef.current.intersectObjects(Object.values(bodyPartsRef.current));

        if (intersects.length > 0) {
            const partId = intersects[0].object.userData.id;

            setSelectedRegions(prev => {
                const newSelection = prev.includes(partId)
                    ? prev.filter(id => id !== partId)
                    : [...prev, partId];
                return newSelection;
            });
        }
    }, []);

    // Attach event listeners
    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        mount.addEventListener('mousemove', handleMouseMove);
        mount.addEventListener('click', handleClick);

        return () => {
            mount.removeEventListener('mousemove', handleMouseMove);
            mount.removeEventListener('click', handleClick);
        };
    }, [handleMouseMove, handleClick]);

    // Handle view angle change
    const handleViewAngleChange = (angle) => {
        setViewAngle(angle);
        if (cameraRef.current && controlsRef.current) {
            const camera = cameraRef.current;
            const controls = controlsRef.current;

            if (angle === 'front') camera.position.set(0, 4, 12);
            else if (angle === 'back') camera.position.set(0, 4, -12);
            else if (angle === 'left') camera.position.set(-12, 4, 0);
            else if (angle === 'right') camera.position.set(12, 4, 0);

            controls.target.set(0, 3, 0);
            controls.update();
        }
    };

    const handleSave = () => {
        onSave({
            regions: selectedRegions,
            painScale,
            painType,
            type: bodyType,
            viewAngle
        });
        onClose();
    };

    const handleClear = () => {
        setSelectedRegions([]);
        setPainScale(5);
        setPainType('dull');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl max-h-[95vh] overflow-hidden">
                <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-6 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="text-3xl">🎯</div>
                        <div>
                            <h2 className="text-2xl font-bold">3D Body Map - {bodyType === 'pain' ? 'Pain' : 'Rash'} Location</h2>
                            <p className="text-primary-100 text-sm">Click on body parts to mark your {bodyType === 'pain' ? 'pain' : 'rash'} locations</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-white hover:text-gray-200 text-3xl hover:scale-110 transition-transform duration-200">
                        ×
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row h-full">
                    <div className="flex-1 p-8">
                        <div className="flex justify-center mb-6 gap-2">
                            {['front', 'back', 'left', 'right'].map(angle => (
                                <button
                                    key={angle}
                                    onClick={() => handleViewAngleChange(angle)}
                                    className={`px-4 py-2 rounded-lg transition-all duration-300 font-semibold ${viewAngle === angle ? 'bg-primary-500 text-white shadow-lg' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                        }`}
                                >
                                    {angle.charAt(0).toUpperCase() + angle.slice(1)}
                                </button>
                            ))}
                        </div>

                        <div
                            ref={mountRef}
                            className="w-full h-[500px] border-4 border-transparent bg-gradient-to-br from-primary-100 via-white to-primary-50 rounded-3xl shadow-2xl relative overflow-hidden"
                            style={{
                                backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                backgroundOrigin: 'border-box',
                                backgroundClip: 'padding-box, border-box'
                            }}
                        />

                        <div className="text-center mt-6">
                            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-6 py-3 rounded-full text-sm font-semibold shadow-md border border-blue-200">
                                <span className="text-xl">💡</span>
                                <span>Select multiple areas • Drag to rotate • Scroll to zoom</span>
                            </div>
                            {bodyType === 'rash' && (
                                <div className="mt-3 inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-xs font-medium border border-red-200">
                                    <span>🔴</span>
                                    <span>Rash areas shown with semi-transparent red overlay</span>
                                </div>
                            )}
                        </div>

                        <div className="mt-8">
                            <label className="block text-lg font-bold text-gray-800 mb-4 text-center flex items-center justify-center gap-2">
                                <span>🔍</span>
                                {bodyType === 'pain' ? 'Pain Type' : 'Rash Characteristics'}
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
                                {PAIN_TYPE_OPTIONS.map((type) => (
                                    <button
                                        key={type.value}
                                        onClick={() => setPainType(type.value)}
                                        className={`p-4 rounded-xl text-center transition-all duration-300 transform hover:scale-105 border-2 ${painType === type.value ? 'bg-primary-500 text-white border-primary-500 shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-primary-300'
                                            }`}
                                    >
                                        <div className="text-2xl mb-2">{type.label.split(' ')[0]}</div>
                                        <div className="font-semibold text-sm mb-1">{type.label.split(' ').slice(1).join(' ')}</div>
                                        <div className={`text-xs ${painType === type.value ? 'text-primary-100' : 'text-gray-500'}`}>
                                            {type.description}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-96 bg-gradient-to-b from-gray-50 to-white p-8 border-l border-gray-200 overflow-y-auto">
                        <div className="mb-8">
                            <label className="block text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <span>📊</span>
                                {bodyType === 'pain' ? 'Pain Level' : 'Severity Level'}
                            </label>

                            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-4">
                                <div className="text-center mb-4">
                                    <div className="text-4xl font-bold text-primary-600 mb-2">{painScale}</div>
                                    <div className="text-sm text-gray-600 font-medium">
                                        {painScale <= 3 ? 'Mild' : painScale <= 6 ? 'Moderate' : 'Severe'}
                                    </div>
                                </div>

                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={painScale}
                                    onChange={(e) => setPainScale(parseInt(e.target.value))}
                                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />

                                <div className="flex justify-between text-xs text-gray-500 mt-2">
                                    <span>1</span>
                                    <span>5</span>
                                    <span>10</span>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <label className="block text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <span>🎯</span>
                                Type
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setBodyType('pain')}
                                    className={`p-4 rounded-xl text-lg font-semibold transition-all duration-300 ${bodyType === 'pain' ? 'bg-primary-500 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    🩺 Pain
                                </button>
                                <button
                                    onClick={() => setBodyType('rash')}
                                    className={`p-4 rounded-xl text-lg font-semibold transition-all duration-300 ${bodyType === 'rash' ? 'bg-primary-500 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    🔴 Rash
                                </button>
                            </div>
                        </div>

                        <div className="mb-8">
                            <label className="block text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <span className="text-2xl">📍</span>
                                <span className="bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                                    Selected Areas ({selectedRegions.length})
                                </span>
                            </label>
                            <div className="max-h-64 overflow-y-auto bg-gradient-to-br from-gray-50 to-white border-2 border-primary-200 rounded-2xl p-4 shadow-lg">
                                {selectedRegions.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="text-6xl mb-3 animate-pulse">🎯</div>
                                        <p className="text-gray-500 font-semibold text-sm">Click on body parts to select</p>
                                        <p className="text-gray-400 text-xs mt-1">Multiple selections supported</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {selectedRegions.map((regionId, index) => (
                                            <div
                                                key={regionId}
                                                className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-50 to-white border border-primary-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 transform hover:scale-[1.02]"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                                                        {index + 1}
                                                    </div>
                                                    <span className="text-gray-800 font-semibold">
                                                        {bodyPartDefinitions[regionId]?.label || regionId}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedRegions(prev => prev.filter(id => id !== regionId));
                                                    }}
                                                    className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 hover:text-red-700 flex items-center justify-center font-bold transition-all duration-200 hover:scale-110"
                                                    title="Remove"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button
                                onClick={handleSave}
                                className="w-full bg-primary-500 text-white py-3 rounded-xl font-bold hover:bg-primary-600 transition-colors"
                            >
                                Save Selection
                            </button>
                            <button
                                onClick={handleClear}
                                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors"
                            >
                                Clear All
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ThreeBodyModel;
