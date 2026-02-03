import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Code, Terminal } from 'lucide-react';

const Skills = () => {
    return (
        <div className="grid md:grid-cols-2 gap-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-800/50 p-6 rounded-xl border border-gray-700"
            >
                <div className="flex items-center gap-3 mb-4">
                    <Code className="text-yellow-400" />
                    <h3 className="text-xl font-bold text-white">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                    {resumeData.skills.languages.map((lang, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="px-3 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-md"
                        >
                            {lang}
                        </motion.span>
                    ))}
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-800/50 p-6 rounded-xl border border-gray-700"
            >
                <div className="flex items-center gap-3 mb-4">
                    <Terminal className="text-purple-400" />
                    <h3 className="text-xl font-bold text-white">Frameworks & Tools</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                    {resumeData.skills.frameworks.map((tool, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + (index * 0.05) }}
                            className="px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-md"
                        >
                            {tool}
                        </motion.span>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default Skills;
