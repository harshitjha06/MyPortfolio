import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { GraduationCap } from 'lucide-react';

const Education = () => {
    return (
        <div className="space-y-6">
            {resumeData.education.map((edu, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition-colors"
                >
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-green-500/10 rounded-lg text-green-400">
                            <GraduationCap size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{edu.school}</h3>
                            <p className="text-green-400 font-medium">{edu.degree}</p>
                            <div className="flex gap-4 mt-2 text-sm text-gray-400">
                                <span>{edu.duration}</span>
                                <span>•</span>
                                <span>GPA: {edu.gpa}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Education;
