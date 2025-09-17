// Função para mostrar o ícone do WhatsApp
function showWhatsAppIcon() {
    const icon = document.getElementById('whatsapp-icon');
    icon.style.display = 'block';
    icon.style.opacity = '1';
}

// Função para esconder o ícone do WhatsApp
function hideWhatsAppIcon() {
    const icon = document.getElementById('whatsapp-icon');
    icon.style.opacity = '0';
    setTimeout(() => {
        icon.style.display = 'none';
    }, 300); // Aguarda a transição antes de esconder
}
