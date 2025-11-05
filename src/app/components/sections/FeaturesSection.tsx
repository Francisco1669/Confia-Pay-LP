"use client";

import { motion } from "framer-motion";
import Icon from "../ui/Icon";

const FeaturesSection = () => {
    const features = [
        {
            icon: "security",
            title: "Segurança Total",
            description: "Onde a segurança se encontra com a inovação. Proteção completa para suas transações.",
            color: "from-brand-blue to-brand-blue/80"
        },
        {
            icon: "analytics",
            title: "Dashboard Inteligente",
            description: "Controle completo das suas vendas com insights financeiros e relatórios detalhados.",
            color: "from-brand-green to-brand-green/80"
        },
        {
            icon: "pix",
            title: "Pix + Boleto",
            description: "Aceite pagamentos via Pix instantâneo e boleto bancário para maior flexibilidade.",
            color: "from-brand-blue to-brand-green"
        },
        {
            icon: "calendar",
            title: "Calendário de Recebíveis",
            description: "Visualize e acompanhe todos os seus recebimentos futuros de forma organizada.",
            color: "from-brand-green to-brand-blue"
        },
        {
            icon: "target",
            title: "Acompanhamento de Meta",
            description: "Defina objetivos de vendas e monitore seu progresso em tempo real.",
            color: "from-brand-blue/80 to-brand-green/80"
        },
        {
            icon: "clock",
            title: "Dinheiro na Hora",
            description: "Receba o dinheiro de algumas transações instantaneamente, sem esperar.",
            color: "from-brand-green/80 to-brand-blue/80"
        },
        {
            icon: "percent",
            title: "Menor Taxa D+1",
            description: "As menores taxas do mercado para recebimento no dia seguinte.",
            color: "from-brand-blue to-brand-green"
        },
        {
            icon: "device",
            title: "Maquininha Personalizada",
            description: "Maquininha com sua marca, fortalecendo a identidade do seu negócio.",
            color: "from-brand-green to-brand-blue/80"
        },
        {
            icon: "mobile",
            title: "App iOS e Android",
            description: "Aplicativo completo para gerenciar suas vendas onde estiver.",
            color: "from-brand-blue/80 to-brand-green"
        },
        {
            icon: "support",
            title: "Suporte Especializado",
            description: "Atendimento dedicado com especialistas prontos para ajudar seu negócio.",
            color: "from-brand-green/80 to-brand-blue"
        },
        {
            icon: "smartphone",
            title: "Venda pelo Celular",
            description: "Aceite pagamentos via tap (aproximação) ou link de pagamento pelo celular.",
            color: "from-brand-blue to-brand-green/80"
        },
        {
            icon: "qr",
            title: "QR Code Pix",
            description: "Gere QR Codes Pix instantaneamente para receber pagamentos na hora.",
            color: "from-brand-green to-brand-blue"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0
        }
    };

    return (
        <section id="solucoes" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                {/* Header da Seção */}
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
                        Soluções Completas para Seu Negócio
                    </motion.h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Descubra como a ConfiaPay pode transformar as vendas do seu negócio com tecnologia de ponta e segurança máxima.
                    </p>
                </motion.div>

                {/* Grid de Features */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            whileHover={{
                                scale: 1.03,
                                y: -5,
                                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
                                transition: { duration: 0.2 }
                            }}
                            className="group relative overflow-hidden bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow duration-300"
                        >
                            {/* Gradient Background on Hover */}
                            <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                            {/* Icon */}
                            <motion.div
                                initial={{ scale: 0.8 }}
                                whileInView={{ scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="mb-4 transform group-hover:scale-110 transition-transform duration-300"
                            >
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} text-white shadow-lg`}>
                                    <Icon name={feature.icon} size={28} className="text-white" />
                                </div>
                            </motion.div>

                            {/* Content */}
                            <h3 className="font-montserrat text-xl font-semibold text-brand-blue mb-3 group-hover:text-brand-green transition-colors duration-300">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Decorative Element */}
                            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.color} opacity-10 rounded-bl-3xl transform translate-x-6 -translate-y-6`} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 25px 50px rgba(0, 169, 135, 0.4)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="bg-brand-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-green/90 transition-colors duration-200 shadow-xl"
                    >
                        Explore Todas as Funcionalidades
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturesSection; 