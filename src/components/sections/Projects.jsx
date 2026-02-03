import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Rocket, Trophy } from 'lucide-react';

const Projects = () => {
    return (
        <div className="space-y-8">
            <div className="space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Rocket className="text-orange-500" />
                    Projects
                </h3>
                <div className="grid gap-6">
                    {resumeData.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-orange-500 transition-colors"
                        >
                            <h4 className="text-xl font-bold text-white mb-2">{project.name}</h4>
                            <p className="text-gray-300 mb-4">{project.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tools.map((tool, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-gray-900 rounded text-xs text-gray-400 border border-gray-700">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Trophy className="text-yellow-500" />
                    Achievements & Awards
                </h3>
                <div className="grid gap-4">
                    {resumeData.achievements.map((achievement, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + (index * 0.1) }}
                            className="flex items-start gap-4 bg-gray-800/30 p-4 rounded-lg border-l-4 border-yellow-500"
                        >
                            <p className="text-gray-200">{achievement}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
