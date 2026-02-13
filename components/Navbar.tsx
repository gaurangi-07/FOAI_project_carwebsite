'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-6 border-b border-white/10 backdrop-blur-md bg-black/20"
        >
            <div className="flex items-center gap-4">
                <Link href="/" className="group">
                    <span className="text-2xl font-bold tracking-[0.2em] font-orbitron group-hover:text-bugatti-user-accent transition-colors duration-300">
                        BUGATTI
                    </span>
                </Link>
            </div>

            <button className="relative px-6 py-2 overflow-hidden group">
                <span className="absolute inset-0 w-full h-full transition duration-300 ease-out opacity-0 bg-bugatti-blue group-hover:opacity-20"></span>
                <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-bugatti-accent-blue to-transparent opacity-50"></span>
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-bugatti-accent-blue to-transparent opacity-50"></span>
                <span className="relative text-sm font-bold tracking-widest uppercase font-rajdhani group-hover:text-bugatti-accent-blue transition-colors">
                    Inquire
                </span>
            </button>
        </motion.nav>
    );
}
