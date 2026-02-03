import { motion } from 'framer-motion';
import { resumeData } from '../../data/resume';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import profileImg from '../../assets/profile.jpg';

const Introduction = () => {
    const { name, role, location, email, mobile, linkedin } = resumeData.personalInfo;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col md:flex-row items-center gap-8 md:gap-12"
        >
            <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
                <div className="w-full h-full rounded-full border-4 border-blue-500 p-1 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                    <img
                        src={profileImg}
                        alt={name}
                        className="w-full h-full object-cover rounded-full"
                    />
                </div>
            </div>

            <div className="text-center md:text-left space-y-4 flex-1">
                <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
                    {name}
                </h2>
                <p className="text-xl text-gray-300">{role}</p>

                <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
                    <a href={`mailto:${email}`} className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                        <Mail size={18} />
                        {email}
                    </a>
                    <a href={`tel:${mobile}`} className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition">
                        <Phone size={18} />
                        {mobile}
                    </a>
                    <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full">
                        <MapPin size={18} />
                        {location}
                    </div>
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-full hover:bg-blue-500 transition">
                        <Linkedin size={18} />
                        LinkedIn
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

export default Introduction;
