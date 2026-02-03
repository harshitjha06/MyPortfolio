import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Award, BookOpen, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

const PublicationCard = ({ pub }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors"
        >
            <div className="flex justify-between items-start gap-4">
                <h4 className="text-lg font-bold text-white mb-2 flex-1">{pub.title}</h4>
                {pub.link && (
                    <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                        <ExternalLink size={20} />
                    </a>
                )}
            </div>

            {pub.abstract && (
                <div className="mt-2">
                    <p className={`text-gray-300 text-sm leading-relaxed ${!isExpanded ? 'line-clamp-2' : ''}`}>
                        {pub.abstract}
                    </p>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="mt-2 flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                        {isExpanded ? (
                            <>Show Less <ChevronUp size={14} /></>
                        ) : (
                            <>Read Abstract <ChevronDown size={14} /></>
                        )}
                    </button>
                </div>
            )}
        </motion.div>
    );
};

const Certifications = () => {
    return (
        <div className="space-y-8">
            <div className="space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                    <Award className="text-purple-500" />
                    Certifications
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                    {resumeData.certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 hover:border-purple-500 transition-colors flex items-center gap-3"
                        >
                            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                            <span className="text-gray-200">{cert}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                    <BookOpen className="text-blue-500" />
                    Publications
                </h3>
                <div className="grid gap-4">
                    {resumeData.publications.map((pub, index) => (
                        <PublicationCard key={index} pub={pub} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Certifications;
