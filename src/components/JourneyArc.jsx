import { motion } from 'framer-motion';

// Offsets: Box is -160px top/right. Size 600px.
// Safe Zone: X: 5-70%, Y: 30-90%.

const heroBrands = [
    { name: "Microsoft", color: "text-[#F25022]", font: "font-bold", size: "text-5xl", x: 35, y: 55, delay: 0 },
    { name: "Azure", color: "text-[#0078D4]", font: "font-bold", size: "text-4xl", x: 60, y: 35, delay: 0.2 },
    { name: "OpenAI", color: "text-[#10A37F]", font: "font-mono font-bold", size: "text-4xl", x: 25, y: 75, delay: 0.4 },
];

const secondaryHeroes = [
    { name: "C#", color: "text-green-400", size: "text-3xl", x: 50, y: 65, delay: 0.5 },
    { name: "DTU", color: "text-white", size: "text-2xl", x: 30, y: 40, delay: 0.3 },
    { name: "Distributed Systems", color: "text-gray-300", size: "text-xl", x: 15, y: 60, delay: 0.9 },
    { name: ".NET Core", color: "text-purple-300", size: "text-xl", x: 65, y: 80, delay: 1.0 },
    { name: "Service Fabric", color: "text-blue-300", size: "text-lg", x: 20, y: 85, delay: 0.7 },
];

const keywords = [
    // Layer 1: Tech Stack
    { name: "Power Pages", color: "text-purple-400", size: "text-base", x: 70, y: 25, delay: 0.6 },
    { name: "Kubernetes", color: "text-blue-400", size: "text-base", x: 45, y: 25, delay: 0.8 },
    { name: "Go", color: "text-cyan-300", size: "text-base", x: 25, y: 30, delay: 1.1 },
    { name: "React.js", color: "text-blue-300", size: "text-base", x: 80, y: 50, delay: 1.2 },
    { name: "TypeScript", color: "text-blue-400", size: "text-sm", x: 40, y: 90, delay: 1.3 },
    { name: "Cloud Security", color: "text-red-300", size: "text-xs", x: 10, y: 75, delay: 1.4 },
    { name: "Kafka", color: "text-gray-400", size: "text-sm", x: 75, y: 15, delay: 1.5 },
    { name: "Docker", color: "text-blue-400", size: "text-sm", x: 5, y: 90, delay: 1.6 },
    { name: "Python", color: "text-yellow-300", size: "text-base", x: 15, y: 45, delay: 1.7 },
    { name: "Spring Boot", color: "text-green-400", size: "text-xs", x: 60, y: 10, delay: 1.8 },
    { name: "SQL", color: "text-orange-300", size: "text-sm", x: 5, y: 55, delay: 1.9 },
    { name: "Java", color: "text-red-400", size: "text-sm", x: 50, y: 10, delay: 2.0 },

    // Layer 2: Concepts
    { name: "Multithreading", color: "text-pink-300", size: "text-xs", x: 85, y: 40, delay: 2.1 },
    { name: "Low-Latency", color: "text-orange-400", size: "text-xs", x: 75, y: 70, delay: 2.2 },
    { name: "ML", color: "text-green-200", size: "text-sm", x: 35, y: 85, delay: 2.3 },
    { name: "Data Analytics", color: "text-yellow-200", size: "text-xs", x: 5, y: 65, delay: 2.4 },
    { name: "Prometheus", color: "text-orange-200", size: "text-[10px]", x: 55, y: 95, delay: 2.5 },
    { name: "TensorFlow", color: "text-orange-400", size: "text-xs", x: 40, y: 20, delay: 2.6 },
    { name: "K-Means", color: "text-blue-200", size: "text-[10px]", x: 10, y: 35, delay: 2.7 },
    { name: "C++", color: "text-blue-500", size: "text-lg", x: 10, y: 50, delay: 2.8 },
    { name: "JPA", color: "text-gray-400", size: "text-[10px]", x: 50, y: 5, delay: 2.9 },
    { name: "Redux", color: "text-purple-300", size: "text-xs", x: 70, y: 60, delay: 3.0 },
    { name: "SharePoint", color: "text-teal-300", size: "text-xs", x: 90, y: 30, delay: 3.1 },
    { name: "Power BI", color: "text-yellow-500", size: "text-xs", x: 70, y: 50, delay: 3.2 },
    { name: "Simulations", color: "text-indigo-300", size: "text-[10px]", x: 20, y: 70, delay: 3.3 },
    { name: "Agile", color: "text-white", size: "text-xs", x: 90, y: 70, delay: 3.4 },
    { name: "DevOps", color: "text-blue-400", size: "text-sm", x: 45, y: 50, delay: 3.5 },

    // Layer 3: Fillers for density
    { name: "CI/CD", color: "text-red-200", size: "text-[10px]", x: 35, y: 15, delay: 3.6 },
    { name: "Scalability", color: "text-green-100", size: "text-xs", x: 80, y: 80, delay: 3.7 },
    { name: "Cloud", color: "text-blue-100", size: "text-[10px]", x: 15, y: 80, delay: 3.8 },
    { name: "API", color: "text-yellow-100", size: "text-xs", x: 60, y: 20, delay: 3.9 },
    { name: "Git", color: "text-orange-100", size: "text-[10px]", x: 5, y: 25, delay: 4.0 },
    { name: "Linux", color: "text-gray-100", size: "text-xs", x: 95, y: 45, delay: 4.1 },
    { name: "Bash", color: "text-green-300", size: "text-[10px]", x: 30, y: 95, delay: 4.2 },
    { name: "JSON", color: "text-purple-200", size: "text-[10px]", x: 25, y: 65, delay: 4.3 },
    { name: "REST", color: "text-blue-200", size: "text-xs", x: 50, y: 35, delay: 4.4 },
    { name: "Node.js", color: "text-green-200", size: "text-xs", x: 85, y: 65, delay: 4.5 },
    { name: "WebSockets", color: "text-pink-200", size: "text-[10px]", x: 40, y: 45, delay: 4.6 },
    { name: "Redis", color: "text-red-300", size: "text-xs", x: 65, y: 10, delay: 4.7 },
    { name: "Microservices", color: "text-cyan-200", size: "text-[10px]", x: 10, y: 15, delay: 4.8 },
];

const JourneyArc = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed -top-40 -right-40 w-[600px] h-[600px] bg-gray-900/40 backdrop-blur-sm border-b border-l border-gray-700/30 rounded-bl-full z-30 shadow-2xl overflow-hidden pointer-events-none"
        >
            {/* Inner Arc Decoration */}
            <div className="absolute inset-0 border-b border-l border-gray-800/50 rounded-bl-full scale-90" />

            {/* Word Cloud Container */}
            <div className="absolute inset-0 translate-y-24 -translate-x-24 w-full h-full">

                {/* Primary Heroes */}
                {heroBrands.map((item, index) => (
                    <motion.div
                        key={`hero-${index}`}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 + item.delay, type: "spring" }}
                        className={`absolute font-bold ${item.color} ${item.font} ${item.size} select-none whitespace-nowrap`}
                        style={{
                            left: `${item.x}%`,
                            top: `${item.y}%`,
                            transform: 'translate(-50%, -50%)',
                            textShadow: '0 0 40px rgba(0,0,0,0.8)'
                        }}
                    >
                        {item.name}
                    </motion.div>
                ))}

                {/* Secondary Heroes */}
                {secondaryHeroes.map((item, index) => (
                    <motion.div
                        key={`sec-hero-${index}`}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 0.9, scale: 1 }}
                        transition={{ delay: 1.2 + item.delay, type: "spring" }}
                        className={`absolute font-bold ${item.color} ${item.size} select-none whitespace-nowrap`}
                        style={{
                            left: `${item.x}%`,
                            top: `${item.y}%`,
                            transform: 'translate(-50%, -50%)',
                            textShadow: '0 0 20px rgba(0,0,0,0.5)'
                        }}
                    >
                        {item.name}
                    </motion.div>
                ))}

                {/* Filler Keywords */}
                {keywords.map((item, index) => (
                    <motion.div
                        key={`keyword-${index}`}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 0.5, scale: 1 }}
                        transition={{ delay: 1.5 + item.delay, type: "spring" }}
                        className={`absolute ${item.color} ${item.size} font-medium select-none whitespace-nowrap`}
                        style={{
                            left: `${item.x}%`,
                            top: `${item.y}%`,
                            transform: `translate(-50%, -50%) rotate(${Math.random() * 30 - 15}deg)`,
                            textShadow: '0 0 10px rgba(0,0,0,0.3)'
                        }}
                    >
                        {item.name}
                    </motion.div>
                ))}
            </div>

            {/* Glowing orb effect in corner */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />
        </motion.div>
    );
};

export default JourneyArc;
