/* ==========================================================================
   LABio - Liga Acadêmica de Biologia Celso
   Lógica Interativa
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Responsivo Mobile Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Fechar menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 2. Filtro de Abas de Vídeos
    const tabBtns = document.querySelectorAll('.tab-btn');
    const videoCards = document.querySelectorAll('.video-card');

    // Função auxiliar para filtrar
    function filtrarVideos(category) {
        videoCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            if (category === 'todos' || cardCat === category) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-tab');
            filtrarVideos(category);
        });
    });

    // CORREÇÃO: Aplica o filtro automaticamente para "Quem Somos" logo que a página abre
    filtrarVideos('quem-somos-tab');

    // 3. Copiar Chave PIX
    const copyPixBtn = document.getElementById('copyPixBtn');
    const pixKeyInput = document.getElementById('pixKey');
    const copySuccessMsg = document.getElementById('copySuccessMsg');

    if (copyPixBtn && pixKeyInput) {
        copyPixBtn.addEventListener('click', () => {
            pixKeyInput.select();
            pixKeyInput.setSelectionRange(0, 99999); // Mobile
            
            navigator.clipboard.writeText(pixKeyInput.value).then(() => {
                copySuccessMsg.innerText = '✓ Chave PIX copiada com sucesso!';
                setTimeout(() => {
                    copySuccessMsg.innerText = '';
                }, 3000);
            }).catch(err => {
                copySuccessMsg.innerText = 'Erro ao copiar. Selecione o texto manualmente.';
            });
        });
    }

    // 4. Formulário "Faça Parte" Simulation
    const joinForm = document.getElementById('joinForm');
    const formFeedback = document.getElementById('formFeedback');

    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formFeedback.style.color = '#2E5A3C';
            formFeedback.innerText = 'Inscrição enviada com sucesso! Entraremos em contato.';
            joinForm.reset();
            setTimeout(() => {
                formFeedback.innerText = '';
            }, 4000);
        });
    }

});
/* ==========================================================================
   Efeito Botânico: Gerador de Folhas ao Rolar a Página
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const leavesContainer = document.getElementById('leavesContainer');
    if (!leavesContainer) return;

    let lastScrollY = window.scrollY;
    let isCreatingLeaf = false;

    // Ícones de folhas do Font Awesome
    const leafIcons = [
        'fa-leaf',
        'fa-seedling',
        'fa-plant-wilt'
    ];

    function createLeaf() {
        const leaf = document.createElement('i');
        
        // Escolhe um ícone aleatório
        const randomIcon = leafIcons[Math.floor(Math.random() * leafIcons.length)];
        leaf.className = `fa-solid ${randomIcon} floating-leaf`;

        // Posição horizontal aleatória (0 a 100% da largura)
        const randomLeft = Math.random() * 95;
        // Tamanho aleatório entre 14px e 28px
        const randomSize = Math.floor(Math.random() * 14) + 14;
        // Duração da animação aleatória entre 5s e 9s
        const randomDuration = (Math.random() * 4 + 5).toFixed(1);

        leaf.style.left = `${randomLeft}%`;
        leaf.style.fontSize = `${randomSize}px`;
        leaf.style.animationDuration = `${randomDuration}s`;

        // Cor suave (alterna entre o verde broto e o creme/madeira)
        const colors = ['#5B8C5A', '#8C6239', '#B4E1B1', '#2E5A3C'];
        leaf.style.color = colors[Math.floor(Math.random() * colors.length)];

        leavesContainer.appendChild(leaf);

        // Remove a folha do DOM após o término da animação
        setTimeout(() => {
            leaf.remove();
        }, randomDuration * 1000);
    }

    // Dispara a criação de folhas apenas durante a rolagem
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Dispara quando rolar mais de 25px
        if (Math.abs(currentScrollY - lastScrollY) > 25 && !isCreatingLeaf) {
            isCreatingLeaf = true;
            createLeaf();
            
            // Intervalo para limitar a quantidade de folhas geradas
            setTimeout(() => {
                isCreatingLeaf = false;
            }, 600); // Cria uma folha a cada 300ms de rolagem

            lastScrollY = currentScrollY;
        }
    });
});
/* ==========================================================================
   Controle de Posicionamento Inicial (Força ir para o Topo no Mobile)
   ========================================================================== */
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.scrollTo(0, 0);

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 0);
});

// Garante que ao recarregar a página pelo celular, o scroll volte para o início
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
}