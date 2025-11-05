"use client";

import { motion } from "framer-motion";
import Icon from "../ui/Icon";

const HeroSection = () => {
    return (
        <section id="inicio" className="min-h-[calc(100vh-8rem)] pt-32 flex items-center justify-center relative overflow-hidden">
            {/* Gradiente de fundo principal */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-light via-white to-gray-light/50"></div>

            {/* Gradiente radial central para profundidade */}
            <div className="absolute inset-0 bg-gradient-radial from-brand-green/8 via-transparent to-brand-blue/5 opacity-80"></div>

            {/* Overlay sutil para suavizar */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-white/20"></div>
            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Título Principal H1 */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-montserrat text-4xl md:text-6xl font-bold text-brand-blue mb-6 leading-tight"
                    >
                        Sua Máquina de Pagamentos
                        <span className="text-brand-green"> Inteligente</span>
                        <br />
                        e Sem Complicação
                    </motion.h1>

                    {/* Subtítulo */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
                    >
                        Aceite pagamentos com boleto, Pix instantâneo e maquininha personalizada.
                        Dashboard completo com controle financeiro inteligente.
                    </motion.p>

                    {/* CTA Principal */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center md:items-center"
                    >
                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 25px 50px rgba(0, 169, 135, 0.4)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="bg-brand-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-green/90 transition-colors duration-200 shadow-xl w-full md:w-auto"
                        >
                            Abra sua Conta Grátis
                        </motion.button>

                        <motion.button
                            whileHover={{
                                scale: 1.02,
                                boxShadow: "0 15px 30px rgba(0, 80, 115, 0.2)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-blue hover:text-white transition-all duration-200 w-full md:w-auto"
                        >
                            Saiba Mais
                        </motion.button>
                    </motion.div>

                    {/* Features em destaque */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="mt-16 mb-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
                    >
                        {[
                            { icon: "security", title: "100% Seguro", desc: "Onde a segurança se encontra com a inovação", bgColor: "from-brand-blue to-brand-blue/80" },
                            { icon: "analytics", title: "Dashboard Completo", desc: "Controle total das suas vendas", bgColor: "from-brand-green to-brand-green/80" },
                            { icon: "pix", title: "Pix + Boleto", desc: "Receba de qualquer forma", bgColor: "from-brand-blue to-brand-green" }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                                className="text-center p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-white/30 shadow-lg"
                            >
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${feature.bgColor} text-white mb-4 shadow-lg`}>
                                    <Icon name={feature.icon} size={32} className="text-white" />
                                </div>
                                <h3 className="font-montserrat font-semibold text-brand-blue mb-2">{feature.title}</h3>
                                <p className="text-gray-600 text-sm">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection; 