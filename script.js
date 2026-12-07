'use strict';

// COLE AQUI o link real da Comunidade do Igor Supremo, quando for enviado.
// Exemplo de formato (não é um convite real): https://chat.whatsapp.com/SEU_CONVITE
const CONFIG = Object.freeze({ communityUrl: '' });

const communityButton = document.getElementById('community-button');
const communityStatus = document.getElementById('community-status');

function validWhatsAppUrl(value) {
  try {
    const url = new URL(value);
    const allowedHosts = ['chat.whatsapp.com', 'whatsapp.com', 'www.whatsapp.com', 'wa.me', 'api.whatsapp.com'];
    return url.protocol === 'https:' && allowedHosts.includes(url.hostname) &&
      !url.username && !url.password && !url.port && url.pathname.length > 1 ? url.href : null;
  } catch { return null; }
}

const communityUrl = validWhatsAppUrl(CONFIG.communityUrl);
if (communityUrl && communityButton && communityStatus) {
  // Um link semântico é melhor que um botão para navegar para um site externo.
  const link = document.createElement('a');
  link.className = communityButton.className;
  link.id = communityButton.id;
  link.href = communityUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.append(...Array.from(communityButton.childNodes));
  communityButton.replaceWith(link);
  communityStatus.hidden = true;
}
