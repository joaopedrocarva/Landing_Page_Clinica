import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-body text-accent/70 tracking-[0.4em] uppercase text-xs mb-4">
            Sobre
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-gradient-gold mb-12">
            Dra. Renata Thainan
          </h2>
          <p className="font-body text-foreground/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Biomédica especializada em harmonização glútea e criadora da técnica Best Bum. 
            Sua atuação une técnica, sensibilidade e responsabilidade para desenhar curvas 
            harmônicas, onde quadril, glúteo e coxa se integram em perfeita fluidez.
          </p>
          <p className="font-body text-foreground/50 text-sm leading-relaxed max-w-xl mx-auto mb-4">
            A Dra. Renata acredita que a verdadeira harmonização não apenas desenha o que 
            faltava, mas restabelece o que sempre deveria existir. Seu propósito é fazer com 
            que cada mulher se sinta confiante e poderosa em suas curvas.
          </p>
          <p className="font-body text-accent/50 text-xs tracking-widest uppercase mt-6">
            CRBM-SP 55824
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-16"
          >
            <a
              href="https://wa.me/5511918269973"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-body text-sm tracking-[0.3em] uppercase border border-primary/40 text-primary px-10 py-4 hover:bg-primary/10 transition-all duration-500"
            >
              Agende sua Consulta
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
