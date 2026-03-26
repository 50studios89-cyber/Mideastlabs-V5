import React from 'react';
import { MessageCircle } from 'lucide-react';
import { usePublishedContactSettings } from '@/contexts/SiteDataContext';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useTranslation } from 'react-i18next';

const WhatsAppButton = () => {
  const { data: contactSettings } = usePublishedContactSettings();
  const { t } = useTranslation();
  
  // Get WhatsApp number from contact settings
  const whatsappNumber = (contactSettings as any)?.whatsapp_number;
  
  // Don't render if no WhatsApp number is configured
  if (!whatsappNumber) {
    return null;
  }
  
  // Format the number for WhatsApp URL (remove spaces, dashes, and + sign)
  const formattedNumber = whatsappNumber.replace(/[\s+\-]/g, '');
  const whatsappUrl = `https://wa.me/${formattedNumber}`;
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
            aria-label={t('whatsapp.chatWithUs', 'Chat with us on WhatsApp')}
          >
            <MessageCircle className="h-7 w-7" fill="white" />
          </a>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>{t('whatsapp.chatWithUs', 'Chat with us on WhatsApp')}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default WhatsAppButton;
