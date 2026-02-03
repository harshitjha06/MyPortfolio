import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const LandingPage = ({ onComplete }) => {
    const [text, setText] = useState('');
    const [showButton, setShowButton] = useState(false);
    const scrollRef = useRef(null);

    const constructorText = `class Portfolio {\n  constructor() {\n    this.name = "Harshit Jha";\n    this.role = "Software Engineer 2";\n    this.company = "Microsoft";\n    this.location = "Bengaluru";\n`;

    const fastText = `    this.email = "harshitjha14@hotmail.com";
    this.mobile = "8826160804";
    this.experience = [
       { company: "Microsoft", role: "Software Engineer 2", years: "2023-Present" },
       { company: "Microsoft", role: "Intern", years: "2022" },
       { company: "Akscellence Info", role: "Intern", years: "2021" }
    ];
    this.education = [
       { school: "DTU", degree: "B.Tech", gpa: "9.41" },
       { school: "Mount Carmel", grade: "12th", score: "95%" },
       { school: "Mount Carmel", grade: "10th", score: "10 GPA" }
    ];
    this.skills = ["C++", "C#", "Java", "Python", "React", "Azure", "Distributed Systems"];
    this.init();
  }

  async init() {
    console.log("Compiling assets...");
    await this.loadmodules();
    return new PortfolioSite(this);
  }
}`;

    useEffect(() => {
        let currentIndex = 0;
        const fullText = constructorText + fastText;

        const typeCharacter = () => {
            if (currentIndex >= fullText.length) {
                setShowButton(true);
                return;
            }

            // Determine if we are in the slow (constructor) or fast part
            const isFastMode = currentIndex >= constructorText.length;

            // In fast mode, add a "chunk" of characters at once to simulate dumping code
            const step = isFastMode ? 5 : 1;
            const speed = isFastMode ? 1 : 10;

            setText(fullText.slice(0, currentIndex + step));
            currentIndex += step;

            // Scroll to bottom
            if (scrollRef.current) {
                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }

            setTimeout(typeCharacter, speed);
        };

        typeCharacter();
    }, []);

    return (
        <div className="min-h-screen bg-black text-green-400 font-mono flex flex-col items-center justify-center p-0 md:p-4">
            <div className="w-full h-screen md:h-auto md:max-w-5xl bg-gray-900 md:rounded-lg p-2 md:p-6 shadow-2xl border-none md:border border-gray-800 relative flex flex-col">
                <div className="hidden md:flex gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="ml-4 text-xs text-gray-500">resume.js — Portfolio</div>
                </div>

                <pre
                    ref={scrollRef}
                    className="flex-1 text-xs md:text-sm lg:text-base whitespace-pre-wrap overflow-y-auto max-h-[70vh] md:max-h-[60vh] scroll-smooth p-4"
                >
                    <code>{text}<span className="animate-pulse">_</span></code>
                </pre>

                {showButton && (
                    <div className="absolute bottom-10 left-0 right-0 flex justify-center">
                        <motion.button
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-green-500 text-black font-bold text-lg rounded shadow-[0_0_20px_rgba(34,197,94,0.6)] hover:bg-green-400 transition-all border-2 border-green-400"
                            onClick={onComplete}
                        >
                            Compile Resume
                        </motion.button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LandingPage;
