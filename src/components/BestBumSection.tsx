import { motion } from "framer-motion";

const BestBumSection = () => {
  return (
    <section id="bestbum" className="py-24 md:py-32 bg-wine-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-accent/80 tracking-[0.4em] uppercase text-xs mb-4">
            Técnica Exclusiva
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-gradient-gold mb-6">
            Best Bum
          </h2>
          <div className="w-16 h-px bg-accent mx-auto mb-8" />
          <p className="font-body text-foreground/70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            A técnica Best Bum é uma metodologia exclusiva criada pela Dra. Renata Thainan 
            para harmonização glútea. Onde quadril, glúteo e coxa se integram em perfeita 
            fluidez, cada procedimento é conduzido com segurança e critério.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            {
              title: "Curvas Harmônicas",
              description: "Desenho personalizado que integra quadril, glúteo e coxa em perfeita fluidez e proporção.",
            },
            {
              title: "Resultados Naturais",
              description: "A verdadeira harmonização restabelece o que sempre deveria existir, com resultados que respeitam sua anatomia.",
            },
            {
              title: "Segurança Total",
              description: "Procedimentos conduzidos com técnica avançada, segurança e critério, refletindo compromisso com a excelência.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center p-8 border border-primary/10 bg-background/30"
            >
              <h3 className="font-display text-xl text-primary mb-4">{item.title}</h3>
              <p className="font-body text-foreground/60 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="font-display text-primary/80 text-lg italic max-w-xl mx-auto">
            "Quando o corpo flui, tudo flui com ele."
          </p>
          <p className="font-body text-accent/60 text-xs tracking-[0.2em] uppercase mt-4">
            Seja uma Musa Best Bum
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BestBumSection;
