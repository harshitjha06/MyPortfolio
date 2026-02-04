import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import carImg from '../assets/porsche_final.png';

const DriftingCar = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showHint, setShowHint] = useState(false);

    // Refs for stale closure prevention
    const showModalRef = useRef(showModal);
    const showHintRef = useRef(showHint);

    useEffect(() => {
        showModalRef.current = showModal;
    }, [showModal]);

    useEffect(() => {
        showHintRef.current = showHint;
    }, [showHint]);

    // Cycle management
    useEffect(() => {
        let cycleTimers = [];
        let intervalId = null;

        const clearCycleTimers = () => {
            cycleTimers.forEach(id => clearTimeout(id));
            cycleTimers = [];
        };

        const runCycle = () => {
            if (sessionStorage.getItem('carAnimationStopped') === 'true') return;
            if (showModalRef.current) return; // Don't start if modal open

            setIsVisible(true);

            // 1. Show Hint at 3s (start of burnout)
            const hintShow = setTimeout(() => {
                if (!showModalRef.current && sessionStorage.getItem('carAnimationStopped') !== 'true') {
                    setShowHint(true);
                }
            }, 3000);
            cycleTimers.push(hintShow);

            // 2. Hide Hint at 7s (end of burnout)
            const hintHide = setTimeout(() => {
                setShowHint(false);
            }, 7000);
            cycleTimers.push(hintHide);

            // 3. End Cycle at 10s
            const endCycle = setTimeout(() => {
                if (!showModalRef.current) {
                    setIsVisible(false);
                    setShowHint(false);
                }
            }, 10000);
            cycleTimers.push(endCycle);
        };

        // Initial check and start
        if (sessionStorage.getItem('carAnimationStopped') !== 'true') {
            // Start first cycle after small delay
            const initialDelay = setTimeout(runCycle, 1000);
            cycleTimers.push(initialDelay);

            // Set recurring interval
            intervalId = setInterval(() => {
                if (!showModalRef.current && sessionStorage.getItem('carAnimationStopped') !== 'true') {
                    setIsVisible(false);
                    setShowHint(false);
                    // Force restart cycle
                    setTimeout(() => {
                        clearCycleTimers();
                        runCycle();
                    }, 50);
                }
            }, 20000);
        }

        return () => {
            clearCycleTimers();
            if (intervalId) clearInterval(intervalId);
        };
    }, []); // Run once on mount

    const handleClose = () => {
        setShowModal(false);
        setShowHint(false);
        sessionStorage.setItem('carAnimationStopped', 'true');
        setIsVisible(false); // Vanish immediately
    };

    const handleCarClick = () => {
        setShowModal(true);
        setShowHint(false); // Hide hint immediately on click
    };

    return (
        <>
            <style>{`
                @keyframes drivePath {
                    0% {
                        transform: translate(-30vw, 80vh) rotate(90deg);
                        animation-timing-function: linear; 
                    }
                    15% {
                        transform: translate(10vw, 75vh) rotate(75deg);
                        animation-timing-function: linear;
                    }
                    30% { transform: translate(50vw, 50vh) rotate(45deg); }
                    30.1% { transform: translate(50.1vw, 50.1vh) rotate(46deg); }
                    31% { transform: translate(49.9vw, 50.0vh) rotate(44deg); }
                    32% { transform: translate(50.0vw, 49.9vh) rotate(45deg); }
                    33% { transform: translate(50.1vw, 50.1vh) rotate(46deg); }
                    34% { transform: translate(50.0vw, 50.0vh) rotate(45deg); }
                    69% { transform: translate(50vw, 50vh) rotate(45deg); }
                    70% {
                        transform: translate(50vw, 50vh) rotate(45deg);
                        animation-timing-function: ease-in;
                    }
                    85% { transform: translate(85vw, 25vh) rotate(35deg); }
                    100% { transform: translate(130vw, -20vh) rotate(30deg); }
                }
                .car-container {
                    animation: drivePath 10s linear forwards;
                    width: 160px;
                    height: 300px;
                    will-change: transform;
                    transform-origin: center center;
                }
            `}</style>

            <AnimatePresence>
                {isVisible && (
                    <div
                        className="fixed inset-0 z-40 pointer-events-none overflow-hidden"
                        style={{ background: 'transparent' }}
                    >
                        <div
                            className="car-container absolute pointer-events-auto cursor-pointer"
                            style={{
                                animationPlayState: showModal ? 'paused' : 'running',
                            }}
                            onClick={handleCarClick}
                        >
                            <img
                                src={carImg}
                                alt="Porsche"
                                className="w-full h-full object-contain relative z-20"
                                style={{ background: 'transparent' }}
                            />

                            {/* Hint Cloud - Only visible during burnout */}
                            <AnimatePresence>
                                {showHint && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.5, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.5, y: 10 }}
                                        className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg font-bold text-xs whitespace-nowrap z-50 pointer-events-none"
                                    >
                                        Tap the car!
                                        {/* Little triangle arrow pointing down */}
                                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white transform rotate-45"></div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 z-10 w-10 h-10">
                                {!showModal && <BurnoutSmoke />}
                            </div>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md"
                        onClick={handleClose}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-black/90 border border-green-500 p-8 rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.3)] text-center max-w-md mx-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 className="text-2xl font-bold text-white mb-2">My Dream Ride</h3>
                            <p className="text-xl text-green-400 font-mono">
                                "I am going to buy this car, Thanks to you"
                            </p>
                            <button
                                onClick={handleClose}
                                className="mt-6 px-6 py-2 bg-green-600 hover:bg-green-500 text-white rounded-full font-bold transition flex items-center gap-2 mx-auto"
                            >
                                Drive on <span className="text-lg">🏎️</span>
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

const BurnoutSmoke = () => {
    return (
        <>
            <style>{`
               @keyframes smokeStream {
                   0% { opacity: 0; transform: translate(0, 0) scale(0.5); }
                   10% { opacity: 0.6; }
                   100% { opacity: 0; transform: translate(var(--dx), 150px) scale(3); }
               }
           `}</style>
            {[...Array(25)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full bg-gray-400 mix-blend-screen blur-md"
                    style={{
                        width: `${20 + Math.random() * 20}px`,
                        height: `${20 + Math.random() * 20}px`,
                        left: `${Math.random() * 40 - 20}px`,
                        top: `${Math.random() * 10}px`,
                        '--dx': `${Math.random() * 60 - 30}px`,
                        animation: `smokeStream 1.5s ease-out forwards`,
                        animationDelay: `${3000 + (Math.random() * 3500)}ms`,
                        opacity: 0
                    }}
                />
            ))}
        </>
    )
}

export default DriftingCar;
