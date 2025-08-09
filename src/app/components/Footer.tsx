"use client";

import { motion } from "framer-motion";
import Icon from "./ui/Icon";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerSections = [
        {
            title: "Produtos",
            links: [
                "Máquina de Pagamentos",
                "Pix Instantâneo",
                "Boleto Bancário",
                "Dashboard Completo",
                "QR Code Pix",
                "App Móvel"
            ]
        },
        {
            title: "Empresa",
            links: [
                "Sobre Nós",
                "Carreiras",
                "Imprensa",
                "Blog",
                "Investidores",
                "Parcerias"
            ]
        },
        {
            title: "Suporte",
            links: [
                "Central de Ajuda",
                "Fale Conosco",
                "Ouvidoria",
                "Status do Sistema",
                "Segurança",
                "Termos de Uso"
            ]
        },
        {
            title: "Legal",
            links: [
                "Política de Privacidade",
                "Termos de Serviço",
                "LGPD",
                "Regulamentações",
                "Tarifas",
                "Contratos"
            ]
        }
    ];

    const socialLinks = [
        { name: "Instagram", icon: "analytics", url: "#" },
        { name: "Twitter", icon: "pix", url: "#" },
        { name: "LinkedIn", icon: "support", url: "#" },
        { name: "YouTube", icon: "rating", url: "#" },
        { name: "Facebook", icon: "trust", url: "#" }
    ];

    return (
        <footer className="bg-brand-blue text-white pt-16 pb-8">
            <div className="container mx-auto px-6">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 mb-12">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2"
                    >
                        <h3 className="font-montserrat text-2xl font-bold text-brand-green mb-4">
                            ConfiaPay
                        </h3>
                        <p className="text-white/80 leading-relaxed mb-6">
                            A fintech brasileira que está revolucionando os pagamentos
                            com segurança, transparência e inovação. Mais de 2 milhões de
                            negócios já confiam em nós.
                        </p>

                        {/* App Download Buttons */}
                        <div className="space-y-3">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="flex items-center bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors duration-200"
                            >
                                <div className="mr-3">
                                    <Icon name="analytics" size={24} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-xs text-white/60">Baixe na</div>
                                    <div className="font-semibold">App Store</div>
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="flex items-center bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors duration-200"
                            >
                                <div className="mr-3">
                                    <Icon name="analytics" size={24} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-xs text-white/60">Disponível no</div>
                                    <div className="font-semibold">Google Play</div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Footer Links */}
                    {footerSections.map((section, sectionIndex) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h4 className="font-montserrat font-semibold mb-4 text-brand-green">
                                {section.title}
                            </h4>
                            <ul className="space-y-2">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <motion.a
                                            href="#"
                                            whileHover={{ x: 5 }}
                                            className="text-white/80 hover:text-white transition-colors duration-200 text-sm block"
                                        >
                                            {link}
                                        </motion.a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-white/20 py-8">
                    {/* Social Links & Contact */}
                    <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
                        {/* Social Media */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="flex items-center space-x-4"
                        >
                            <span className="text-white/60 text-sm">Siga-nos:</span>
                            <div className="flex space-x-3">
                                {socialLinks.map((social) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.url}
                                        whileHover={{ scale: 1.2, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="p-2 bg-white/10 rounded-full hover:bg-brand-green hover:text-white transition-all duration-200"
                                        title={social.name}
                                    >
                                        <Icon name={social.icon} size={20} className="text-white" />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="text-center lg:text-right"
                        >
                            <div className="flex items-center justify-center lg:justify-end space-x-4 mb-1">
                                <div className="flex items-center space-x-1">
                                    <Icon name="support" size={16} className="text-brand-green" />
                                    <span className="text-white/80 text-sm">0800 123 4567</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <Icon name="trust" size={16} className="text-brand-green" />
                                    <span className="text-white/80 text-sm">contato@confiapay.com.br</span>
                                </div>
                            </div>
                            <p className="text-white/60 text-xs">
                                Atendimento 24/7 | SAC e Ouvidoria
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Security & Compliance */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="bg-white/5 rounded-xl p-6 mb-8"
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        {[
                            { icon: "security", text: "Regulado pelo BACEN" },
                            { icon: "trust", text: "Protegido pelo FGC" },
                            { icon: "excellence", text: "Certificação ISO 27001" },
                            { icon: "transparency", text: "Conforme LGPD" }
                        ].map((item, index) => (
                            <div key={index} className="text-center">
                                <div className="mb-2 flex justify-center">
                                    <Icon name={item.icon} size={28} className="text-brand-green" />
                                </div>
                                <div className="text-xs text-white/80">{item.text}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Bottom Copyright */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center pt-6 border-t border-white/20"
                >
                    <div className="text-white/60 text-sm space-y-2">
                        <p>
                            © {currentYear} ConfiaPay Instituição de Pagamento S.A. - CNPJ: 12.345.678/0001-90
                        </p>
                        <p>
                            Rua das Finanças, 123 - São Paulo, SP - CEP: 01234-567
                        </p>
                        <p className="text-xs">
                            ConfiaPay é uma marca registrada. Todos os direitos reservados.
                            Instituição de Pagamento autorizada pelo Banco Central do Brasil.
                        </p>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer; 