import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Introduction from './sections/Introduction';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';

const tabs = [
    { id: 'intro', label: 'Introduction', component: Introduction },
    { id: 'edu', label: 'Education', component: Education },
    { id: 'exp', label: 'Experience', component: Experience },
    { id: 'skills', label: 'Skills', component: Skills },
    { id: 'projects', label: 'Projects', component: Projects },
    { id: 'certs', label: 'Certifications & Publications', component: Certifications },
];

import DriftingCar from './DriftingCar';
import LiveCodeBanner from './LiveCodeBanner';
import JourneyArc from './JourneyArc';

const MainPage = () => {
    const [activeTab, setActiveTab] = useState('intro');

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-4 relative overflow-hidden">
            <JourneyArc />
            <DriftingCar />

            {/* Fixed Top Navigation Bar */}
            {/* Lowered to top-20 (5rem) for significant gap */}
            <div className="fixed top-20 left-0 right-0 z-50 flex justify-center px-4">
                <nav className="w-fit flex flex-wrap justify-center gap-2 bg-gray-800/90 p-3 rounded-2xl backdrop-blur-md border border-gray-700/50 shadow-2xl">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-colors ${activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                        </button>
                    ))}
                </nav>
            </div>

            {/* Main Layout Container */}
            {/* pt-48: Nav is top-20 (5rem) + height (~4rem) = ~9rem. + gap. 
                Let's say pt-44 (11rem) to clear it comfortably. */}
            <div className="flex justify-center gap-8 max-w-[1800px] mx-auto relative z-10 box-border px-4 pt-44">

                {/* Left Column: Live Code */}
                {/* sticky top-44 to match padding-top exactly, so it starts with content */}
                <div className="hidden lg:flex w-72 sticky top-44 h-fit justify-end self-start">
                    <LiveCodeBanner />
                </div>

                {/* Center Column: Content */}
                {/* max-w-5xl to match Nav Bar width exactly */}
                <div className="flex-1 max-w-5xl min-h-screen flex flex-col relative">
                    <div className="w-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="bg-gray-900/50 p-6 md:p-8 rounded-2xl border border-gray-800 backdrop-blur-sm shadow-2xl"
                            >
                                {tabs.find(t => t.id === activeTab)?.component()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right Column: Empty Spacer to balance layout (if we want perfect center) 
                    OR just remove it? User said "Remove spotify". 
                    If we remove right col, center col might shift left. 
                    Flex justify-center handles it, but check behaviors.
                    If we want Center column centered in VIEWPORT, we need balanced sidebars or just auto margins.
                    Flex container justify-center does this.
                    But if Left is present and Right is not, it will be Off-Center.
                    We need a dummy right column or use grid.
                    Let's use a dummy spacer of same width to keep main content perfectly centered.
                */}
                <div className="hidden lg:flex w-72 sticky top-44 h-fit justify-start self-start pointer-events-none opacity-0">
                    {/* Spacer matches Left Column width */}
                </div>
            </div>
        </div>
    );
};

export default MainPage;
