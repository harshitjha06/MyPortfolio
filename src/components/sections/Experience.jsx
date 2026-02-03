import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    return (
        <div className="space-y-6">
            {resumeData.experience.map((exp, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition-colors"
                >
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                            <Briefcase size={24} />
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                                <div>
                                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                    <p className="text-lg text-blue-400">{exp.company}</p>
                                </div>
                                <span className="text-sm text-gray-400 mt-1 md:mt-0">{exp.duration}</span>
                            </div>

                            <p className="text-gray-300 leading-relaxed mb-4">
                                {exp.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {exp.techStack.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 bg-gray-700 rounded-full text-xs text-gray-300">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Experience;
