"use client";

import { motion } from "framer-motion";
import Icon from "../ui/Icon";

const TestimonialsSection = () => {
    const testimonials = [
        {
            name: "Maria Silva",
            occupation: "Empresária",
            location: "São Paulo, SP",
            avatar: "👩‍💼",
            rating: 5,
            text: "A ConfiaPay transformou completamente como eu gerencio meu negócio. O Pix é instantâneo e nunca tive problemas com segurança. Recomendo para todos os empreendedores!"
        },
        {
            name: "João Santos",
            occupation: "Designer Freelancer",
            location: "Rio de Janeiro, RJ",
            avatar: "👨‍🎨",
            rating: 5,
            text: "Como freelancer, preciso receber pagamentos de forma rápida e segura. A ConfiaPay me oferece Pix instantâneo e o dashboard me ajuda a controlar todas as receitas."
        },
        {
            name: "Ana Costa",
            occupation: "Lojista",
            location: "Belo Horizonte, MG",
            avatar: "👩‍🏪",
            rating: 5,
            text: "Como lojista, preciso de soluções práticas para receber pagamentos. A ConfiaPay me ajuda com Pix instantâneo, boleto e até vendas pelo celular!"
        },
        {
            name: "Carlos Oliveira",
            occupation: "Engenheiro",
            location: "Brasília, DF",
            avatar: "👨‍🔧",
            rating: 5,
            text: "A segurança da ConfiaPay me impressiona. Trabalho com tecnologia e sei reconhecer quando algo é bem feito. Confio meu dinheiro aqui sem hesitar."
        },
        {
            name: "Lucia Ferreira",
            occupation: "Médica",
            location: "Salvador, BA",
            avatar: "👩‍⚕️",
            rating: 5,
            text: "Na minha clínica, uso a ConfiaPay para receber consultas. O QR Code Pix é prático e o calendário de recebíveis me ajuda no controle financeiro da clínica!"
        },
        {
            name: "Roberto Lima",
            occupation: "Comerciante",
            location: "Recife, PE",
            avatar: "👨‍💼",
            rating: 5,
            text: "Minha loja aceita pagamentos via ConfiaPay e nunca tive problemas. Os clientes adoram a facilidade e eu fico tranquilo com a segurança das transações."
        }
    ];

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                ★
            </span>
        ));
    };

    return (
        <section id="depoimentos" className="py-20 bg-gradient-to-br from-gray-light to-white">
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
                        O que Nossos Clientes Dizem
                    </motion.h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Mais de 2 milhões de negócios já confiam na ConfiaPay.
                        Veja alguns depoimentos de quem já faz parte desta revolução dos pagamentos.
                    </p>
                </motion.div>

                {/* Grid de Depoimentos */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{
                                scale: 1.03,
                                y: -5,
                                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.12)",
                                transition: { duration: 0.2 }
                            }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden"
                        >
                            {/* Decorative Element */}
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-brand-green/10 to-brand-blue/10 rounded-bl-3xl transform translate-x-6 -translate-y-6" />

                            {/* Avatar e Info */}
                            <div className="flex items-center mb-4">
                                <div className="text-3xl mr-4">{testimonial.avatar}</div>
                                <div>
                                    <h4 className="font-montserrat font-semibold text-brand-blue">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-sm text-gray-600">{testimonial.occupation}</p>
                                    <p className="text-xs text-gray-500">{testimonial.location}</p>
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="flex items-center mb-4">
                                {renderStars(testimonial.rating)}
                            </div>

                            {/* Depoimento */}
                            <p className="text-gray-600 leading-relaxed italic">
                                &ldquo;{testimonial.text}&rdquo;
                            </p>

                            {/* Quote Icon */}
                            <div className="absolute bottom-4 right-4 text-brand-green/20 text-4xl font-serif">
                                &rdquo;
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Estatísticas de Satisfação */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-12"
                >
                    <h3 className="font-montserrat text-2xl font-semibold text-brand-blue text-center mb-8">
                        Índices de Satisfação
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        {[
                            { metric: "98%", label: "Satisfação Geral", icon: "satisfaction", color: "from-brand-green to-brand-green/80" },
                            { metric: "4.8★", label: "Avaliação na Loja", icon: "rating", color: "from-brand-blue to-brand-blue/80" },
                            { metric: "24/7", label: "Suporte Disponível", icon: "support", color: "from-brand-blue to-brand-green" },
                            { metric: "99.9%", label: "Uptime do Sistema", icon: "uptime", color: "from-brand-green to-brand-blue" }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="p-4"
                            >
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${stat.color} text-white mb-4 shadow-lg mx-auto`}>
                                    <Icon name={stat.icon} size={28} className="text-white" />
                                </div>
                                <div className="font-montserrat text-2xl font-bold text-brand-blue mb-1">
                                    {stat.metric}
                                </div>
                                <div className="text-sm text-gray-600">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA Final */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <p className="text-lg text-gray-600 mb-6">
                        Junte-se a milhões de empreendedores satisfeitos
                    </p>
                    <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center md:items-center">
                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 25px 50px rgba(0, 169, 135, 0.4)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="bg-brand-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-green/90 transition-colors duration-200 shadow-xl w-full md:w-auto"
                        >
                            Começar a Vender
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
                            Ver Mais Depoimentos
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TestimonialsSection; 