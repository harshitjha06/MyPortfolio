import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const codeSnippets = [
    "function optimize() { return true; }",
    "const data = await fetch('/api/stats');",
    "if (latency < 10ms) scaleUp();",
    "users.map(u => u.upgrade());",
    "// TODO: Refactor legacy logic",
    "import { neural_net } from 'ai';",
    "system.init({ mode: 'FAST' });",
    "while(alive) { code(); }",
    "git push origin master --force",
    "docker compose up -d",
    "kubectl apply -f deployment.yaml"
];

const LiveCodeBanner = () => {
    const [text, setText] = useState("");
    const scrollRef = useRef(null);

    useEffect(() => {
        let currentText = "";
        let isTyping = true;

        const typeLoop = () => {
            if (!isTyping) return;

            // Pick random snippet
            const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
            const chars = snippet.split("");

            let charIndex = 0;

            const typeChar = () => {
                if (charIndex >= chars.length) {
                    currentText += "\n";
                    setText(currentText);
                    // Scroll to bottom
                    if (scrollRef.current) {
                        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                    }
                    setTimeout(typeLoop, 100); // Delay before next line
                    return;
                }

                currentText += chars[charIndex];
                setText(currentText);
                charIndex++;

                // Super fast typing
                setTimeout(typeChar, 20 + Math.random() * 30);
            };

            typeChar();
        };

        typeLoop();

        return () => {
            isTyping = false;
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center gap-2 z-40 w-full"
        >
            <div className="w-full bg-black/80 backdrop-blur-md border border-gray-800 rounded-lg overflow-hidden shadow-2xl flex flex-col h-[500px]">
                {/* Header */}
                <div className="bg-gray-900 p-2 border-b border-gray-800 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 font-mono">Live: Harshit's Laptop</span>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                </div>

                {/* Code Area */}
                <div ref={scrollRef} className="flex-1 p-3 font-mono text-[10px] text-green-500/80 overflow-hidden whitespace-pre-wrap break-all relative">
                    {text}
                    <span className="animate-pulse block w-2 h-4 bg-green-500 mt-1"></span>

                    {/* Gradient Fade Overlay */}
                    <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
                </div>
            </div>
        </motion.div>
    );
};

export default LiveCodeBanner;
