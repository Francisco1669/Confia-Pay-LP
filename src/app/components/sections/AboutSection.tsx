"use client";

import { motion } from "framer-motion";
import Icon from "../ui/Icon";

const AboutSection = () => {
    const values = [
        {
            icon: "transparency",
            title: "Transparência",
            description: "Clareza em todas as operações, sem taxas ocultas ou pegadinhas.",
            color: "from-brand-blue to-brand-blue/80"
        },
        {
            icon: "innovation",
            title: "Inovação",
            description: "Tecnologia de ponta para simplificar sua vida financeira.",
            color: "from-brand-green to-brand-green/80"
        },
        {
            icon: "trust",
            title: "Confiança",
            description: "Relacionamento sólido baseado em segurança e credibilidade.",
            color: "from-brand-blue to-brand-green"
        },
        {
            icon: "excellence",
            title: "Excelência",
            description: "Atendimento excepcional e produtos de qualidade superior.",
            color: "from-brand-green to-brand-blue"
        }
    ];

    const stats = [
        { number: "2M+", label: "Negócios Atendidos" },
        { number: "R$ 15B", label: "Transacionado" },
        { number: "99.9%", label: "Uptime" },
        { number: "4.8★", label: "Avaliação App" }
    ];

    return (
        <section id="sobre" className="py-20 bg-white">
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
                        Sobre a ConfiaPay
                    </motion.h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Nascemos para democratizar o acesso às soluções de pagamento no Brasil,
                        oferecendo tecnologia moderna, segura e acessível para todos os negócios.
                    </p>
                </motion.div>

                {/* História e Missão */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Nossa História */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="font-montserrat text-2xl font-semibold text-brand-blue">
                            Nossa História
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Fundada em 2020 por uma equipe apaixonada por tecnologia e pagamentos,
                            a ConfiaPay surgiu com o propósito de transformar como os negócios
                            recebem pagamentos no Brasil. Identificamos as dificuldades que milhões de
                            empreendedores enfrentavam com soluções complexas e caras.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Em apenas 4 anos, já atendemos mais de 2 milhões de negócios,
                            processamos mais de R$ 15 bilhões em transações e nos tornamos
                            referência em inovação e segurança no setor de pagamentos brasileiro.
                        </p>
                    </motion.div>

                    {/* Nossa Missão */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="font-montserrat text-2xl font-semibold text-brand-blue">
                            Nossa Missão
                        </h3>
                        <div className="bg-gradient-to-r from-brand-green/10 to-brand-blue/10 p-6 rounded-2xl border-l-4 border-brand-green">
                            <p className="text-gray-700 font-medium italic text-lg leading-relaxed">
                                &quot;Democratizar o acesso às soluções de pagamento, oferecendo
                                tecnologia inovadora, segura e transparente que empodera
                                empreendedores a crescer e prosperar em seus negócios.&quot;
                            </p>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                            Acreditamos que todos os empreendedores merecem ter acesso a soluções
                            de pagamento de qualidade, independentemente do tamanho do seu negócio.
                            Por isso, trabalhamos incansavelmente para tornar os pagamentos
                            mais simples, seguros e acessíveis.
                        </p>
                    </motion.div>
                </div>

                {/* Valores */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h3 className="font-montserrat text-2xl font-semibold text-brand-blue text-center mb-12">
                        Nossos Valores
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{
                                    scale: 1.03,
                                    y: -5,
                                    boxShadow: "0 15px 30px rgba(0, 0, 0, 0.1)",
                                    transition: { duration: 0.2 }
                                }}
                                className="text-center p-6 bg-gray-light/50 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300"
                            >
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${value.color} text-white mb-4 shadow-lg mx-auto`}>
                                    <Icon name={value.icon} size={28} className="text-white" />
                                </div>
                                <h4 className="font-montserrat font-semibold text-brand-blue mb-2">
                                    {value.title}
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Estatísticas */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-brand-blue to-brand-green rounded-2xl p-8 text-white"
                >
                    <h3 className="font-montserrat text-2xl font-semibold text-center mb-12">
                        ConfiaPay em Números
                    </h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center"
                            >
                                <div className="font-montserrat text-3xl md:text-4xl font-bold mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-white/80 text-sm font-medium">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <p className="text-lg text-gray-600 mb-6">
                        Faça parte da revolução dos pagamentos no Brasil
                    </p>
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 25px 50px rgba(0, 169, 135, 0.4)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="bg-brand-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-green/90 transition-colors duration-200 shadow-xl"
                    >
                        Junte-se a Nós
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection; 