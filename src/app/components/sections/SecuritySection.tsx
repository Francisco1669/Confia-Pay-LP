
"use client";

import { motion } from "framer-motion";
import Icon from "../ui/Icon";

const SecuritySection = () => {
    const securityFeatures = [
        {
            title: "Criptografia de Ponta",
            description: "Todos os seus dados são protegidos com criptografia AES-256, o mesmo padrão usado por bancos internacionais.",
            icon: "security",
            details: ["Certificação SSL/TLS", "Tokens únicos por transação", "Chaves rotacionadas automaticamente"]
        },
        {
            title: "Conformidade LGPD",
            description: "Total adequação à Lei Geral de Proteção de Dados, garantindo transparência e controle sobre suas informações.",
            icon: "support",
            details: ["Consentimento explícito", "Direito ao esquecimento", "Portabilidade de dados"]
        },
        {
            title: "Autenticação Dupla",
            description: "Dupla camada de segurança com biometria, SMS ou app autenticador para máxima proteção.",
            icon: "uptime",
            details: ["Biometria facial e digital", "SMS e WhatsApp", "Google Authenticator"]
        }
    ];

    return (
        <section id="seguranca" className="py-20 bg-gradient-to-br from-gray-light to-white">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.h2
                        initial={{ opacity: 0, y: 50, clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                            clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)"
                        }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="font-montserrat text-3xl md:text-4xl font-bold text-brand-blue mb-4"
                    >
                        Onde a Segurança se Encontra com a Inovação
                    </motion.h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Sua confiança é nossa prioridade. Por isso, implementamos as mais avançadas tecnologias de segurança
                        para proteger suas transações e dados do seu negócio.
                    </p>
                </motion.div>

                {/* Ícone Central */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-r from-brand-blue to-brand-green rounded-full shadow-2xl">
                        <Icon name="security" className="w-16 h-16 text-white" />
                    </div>
                </motion.div>

                {/* Grid de Segurança */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {securityFeatures.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                        >
                            {/* Icon */}
                            <motion.div
                                initial={{ scale: 0.5 }}
                                whileInView={{ scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                                className="flex justify-center mb-4"
                            >
                                <div className="w-16 h-16 bg-gradient-to-r from-brand-blue to-brand-green rounded-full flex items-center justify-center">
                                    <Icon name={feature.icon as "security" | "support" | "uptime"} className="w-8 h-8 text-white" />
                                </div>
                            </motion.div>

                            {/* Title */}
                            <h3 className="font-montserrat text-xl font-semibold text-brand-blue mb-3 text-center">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-600 mb-6 text-center leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Details */}
                            <motion.ul
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                                className="space-y-2"
                            >
                                {feature.details.map((detail, detailIndex) => (
                                    <li key={detailIndex} className="flex items-center text-sm text-gray-600">
                                        <span className="w-2 h-2 bg-brand-green rounded-full mr-3 flex-shrink-0"></span>
                                        {detail}
                                    </li>
                                ))}
                            </motion.ul>
                        </motion.div>
                    ))}
                </div>

                {/* Certificações */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
                >
                    <h3 className="font-montserrat text-2xl font-semibold text-brand-blue mb-6 text-center">
                        Certificações e Conformidades
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { name: "PCI DSS", desc: "Nível 1" },
                            { name: "ISO 27001", desc: "Certificado" },
                            { name: "LGPD", desc: "Conforme" },
                            { name: "BACEN", desc: "Regulamentado" }
                        ].map((cert, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="p-4 border-2 border-brand-green/20 rounded-xl hover:border-brand-green/40 transition-colors duration-300"
                            >
                                <div className="font-semibold text-brand-blue">{cert.name}</div>
                                <div className="text-sm text-gray-600">{cert.desc}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA de Segurança */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <p className="text-lg text-gray-600 mb-6">
                        Quer saber mais sobre como protegemos seus dados?
                    </p>
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 25px 50px rgba(0, 80, 115, 0.4)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="bg-brand-blue text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-blue/90 transition-colors duration-200 shadow-xl"
                    >
                        Central de Segurança
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default SecuritySection; 