import { motion } from "framer-motion";
import serviceFacial from "@/assets/service-facial.jpg";
import serviceGlutea from "@/assets/service-glutea.jpg";
import serviceLaser from "@/assets/service-laser.jpg";

const services = [
  {
    title: "Harmonização Facial",
    description: "Procedimentos avançados para realçar a beleza natural do seu rosto com técnicas minimamente invasivas.",
    image: serviceFacial,
  },
  {
    title: "Harmonização Glútea",
    description: "Técnica Best Bum exclusiva para modelar e valorizar o contorno glúteo com resultados naturais e harmônicos.",
    image: serviceGlutea,
  },
  {
    title: "Tecnologia a Laser",
    description: "Equipamentos de última geração para tratamentos de pele com máxima precisão e segurança.",
    image: serviceLaser,
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24 md:py-32 bg-background">
      <div className="container max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="font-body text-accent/60 tracking-[0.4em] uppercase text-xs mb-4">
            Nossos Serviços
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-gradient-gold">
            Excelência em Estética
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="group"
            >
              <div className="border border-gold overflow-hidden bg-card">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-display text-xl text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="font-body text-foreground/60 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
