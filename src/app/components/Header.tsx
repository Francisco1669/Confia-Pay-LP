"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setIsMobileMenuOpen(false);
    };

    const navItems = [
        { label: "Início", id: "inicio" },
        { label: "Soluções", id: "solucoes" },
        { label: "Segurança", id: "seguranca" },
        { label: "Sobre", id: "sobre" },
        { label: "Depoimentos", id: "depoimentos" },
    ];

    return (
        <>
            {/* Desktop Header */}
            <motion.header
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="hidden md:block fixed top-[50px] left-1/4 -translate-x-1/2 z-50 w-[90%] lg:w-3/5 max-w-5xl"
            >
                <nav
                    className={`
                        bg-navbar-bg backdrop-blur-lg rounded-full px-6 py-4 
                        shadow-lg border border-white/20 transition-all duration-300
                        ${isScrolled ? "shadow-xl bg-white/90" : ""}
                    `}
                >
                    <div className="flex items-center justify-between w-full">
                        {/* Logo Desktop */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center cursor-pointer"
                            onClick={() => scrollToSection("inicio")}
                        >
                            <Image
                                src="/logo_confiapay.svg"
                                alt="ConfiaPay"
                                width={120}
                                height={32}
                                className="h-8 w-auto"
                            />
                        </motion.div>

                        {/* Navigation Items */}
                        <div className="flex items-center justify-center flex-1 space-x-6">
                            {navItems.map((item) => (
                                <motion.button
                                    key={item.id}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => scrollToSection(item.id)}
                                    className="text-gray-dark hover:text-brand-blue transition-colors duration-200 font-medium"
                                >
                                    {item.label}
                                </motion.button>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 20px 40px rgba(0, 169, 135, 0.3)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="bg-brand-green text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-green/90 transition-colors duration-200 shadow-lg"
                        >
                            Abra sua Conta
                        </motion.button>
                    </div>
                </nav>
            </motion.header>

            {/* Mobile Header */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`
                    md:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300
                    ${isScrolled
                        ? "bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-200/50"
                        : "bg-white/90 backdrop-blur-md"
                    }
                `}
            >
                <div className="flex items-center justify-between px-4 py-4">
                    {/* Logo Mobile */}
                    <motion.div
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center cursor-pointer"
                        onClick={() => scrollToSection("inicio")}
                    >
                        <Image
                            src="/logo_confiapay.svg"
                            alt="ConfiaPay"
                            width={105}
                            height={28}
                            className="h-7 w-auto"
                        />
                    </motion.div>

                    {/* Hamburger Menu Button */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="relative p-2 text-brand-blue"
                        aria-label="Menu"
                    >
                        <div className="w-6 h-6 flex flex-col justify-center items-center">
                            <motion.span
                                animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="block w-6 h-0.5 bg-current mb-1.5 origin-center"
                            />
                            <motion.span
                                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="block w-6 h-0.5 bg-current mb-1.5"
                            />
                            <motion.span
                                animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="block w-6 h-0.5 bg-current origin-center"
                            />
                        </div>
                    </motion.button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{
                                type: "spring",
                                damping: 25,
                                stiffness: 120,
                                duration: 0.4
                            }}
                            className="absolute right-4 top-20 w-72 max-w-[calc(100vw-48px)] bg-white shadow-2xl rounded-2xl overflow-hidden"
                            style={{ height: 'auto', maxHeight: '70vh' }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex flex-col">
                                {/* Header do Menu Mobile */}
                                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                                    <div className="flex items-center">
                                        <Image
                                            src="/logo_confiapay.svg"
                                            alt="ConfiaPay"
                                            width={75}
                                            height={20}
                                            className="h-5 w-auto mr-2"
                                        />
                                        <span className="font-montserrat font-bold text-sm text-brand-blue">
                                            Menu
                                        </span>
                                    </div>
                                    <motion.button
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-1 text-gray-500 hover:text-brand-blue transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </motion.button>
                                </div>

                                {/* Navigation Items Mobile */}
                                <div className="px-4 py-4">
                                    <div className="space-y-1">
                                        {navItems.map((item, index) => (
                                            <motion.button
                                                key={item.id}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.1 + 0.2 }}
                                                whileHover={{
                                                    x: 6,
                                                    backgroundColor: "rgba(0, 169, 135, 0.05)"
                                                }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={() => scrollToSection(item.id)}
                                                className="block w-full text-left text-base font-medium text-gray-dark hover:text-brand-blue transition-all duration-200 py-3 px-3 rounded-lg"
                                            >
                                                {item.label}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>

                                {/* CTA Button Mobile */}
                                <div className="p-4 border-t border-gray-100">
                                    <motion.button
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-brand-green text-white py-3 rounded-full font-semibold text-base hover:bg-brand-green/90 transition-colors duration-200 shadow-lg"
                                    >
                                        Abra sua Conta
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header; 