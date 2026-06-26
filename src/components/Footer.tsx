const Footer = () => {
  return (
    <footer className="py-10 bg-background border-t border-primary/10">
      <div className="container text-center">
        <p className="font-display text-primary text-lg mb-2">
          Dra. Renata Thainan
        </p>
        <p className="font-body text-accent/50 text-xs tracking-widest mb-1">
          Estética Avançada · Harmonização Glútea
        </p>
        <p className="font-body text-foreground/30 text-xs tracking-widest mt-4">
          © {new Date().getFullYear()} — Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
};

export default Footer;
