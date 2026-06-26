import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 md:py-32 bg-wine-dark">
      <div className="container max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent/70 tracking-[0.4em] uppercase text-xs mb-4">
            Contato
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-gradient-gold">
            Fale Conosco
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 text-center"
        >
          <div>
            <p className="font-display text-primary text-lg mb-2">Telefone</p>
            <a href="https://wa.me/5511918269973" className="font-body text-foreground/60 text-sm hover:text-primary transition-colors">
              (11) 91826-9973
            </a>
          </div>
          <div>
            <p className="font-display text-primary text-lg mb-2">E-mail</p>
            <a href="mailto:clinicarenatathainan@gmail.com" className="font-body text-foreground/60 text-sm hover:text-primary transition-colors">
              clinicarenatathainan@gmail.com
            </a>
          </div>
          <div>
            <p className="font-display text-primary text-lg mb-2">Instagram</p>
            <a href="https://instagram.com/drarenatathainan" target="_blank" rel="noopener noreferrer" className="font-body text-foreground/60 text-sm hover:text-primary transition-colors">
              @drarenatathainan
            </a>
          </div>
          <div>
            <p className="font-display text-primary text-lg mb-2">Endereço</p>
            <p className="font-body text-foreground/60 text-sm">
              Rua Joana Angélica, 249<br />Sala 84 — São Caetano do Sul, SP
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
