import { motion } from 'framer-motion';
import { Music } from 'lucide-react';

const SpotifyBanner = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center gap-4 z-40 w-full"
        >
            <a
                href="https://open.spotify.com/track/2Fs18NaCDuluPG1DHGw1XG"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-32 h-80 bg-black/80 backdrop-blur-md border border-green-500/30 rounded-full flex flex-col items-center justify-between py-8 overflow-hidden hover:border-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all duration-300"
            >
                {/* Spotify Logo / Icon */}
                <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-black shadow-lg z-10 shrink-0">
                    <Music size={28} strokeWidth={3} />
                </div>

                {/* Vertical Text - Standard CSS Writing Mode */}
                <div className="flex-1 flex items-center justify-center w-full py-4 overflow-hidden">
                    <span className="text-xl font-bold tracking-widest text-green-400 group-hover:text-white transition-colors whitespace-nowrap uppercase" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                        Life is a Highway
                    </span>
                </div>

                {/* Animation Bars */}
                <div className="flex items-end gap-1 h-8 shrink-0">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            animate={{
                                height: ["20%", "80%", "40%", "90%", "30%"]
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.8,
                                ease: "linear",
                                delay: i * 0.1
                            }}
                            className="w-1 bg-green-500 rounded-full"
                        />
                    ))}
                </div>
            </a>
        </motion.div>
    );
};

export default SpotifyBanner;
