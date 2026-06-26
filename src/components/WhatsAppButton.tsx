import { MessageCircle } from "lucide-react";

const PHONE = "5511970910102";
const MESSAGE = "Ola gostaria de saber mais sobre os procedimentos";
const encodedMessage = encodeURIComponent(MESSAGE);
const appUrl = `whatsapp://send?phone=${PHONE}&text=${encodedMessage}`;
const webUrl = `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodedMessage}`;

const WhatsAppButton = () => {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const isMobile = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (!isMobile) return;

    event.preventDefault();
    window.location.href = appUrl;
  };

  return (
    <a
      href={webUrl}
      target="_self"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Contato via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
    >
      <MessageCircle size={28} fill="white" strokeWidth={0} />
    </a>
  );
};

export default WhatsAppButton;
