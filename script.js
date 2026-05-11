(function () {

    const modalMap = {
        'modal-istana': document.getElementById('modal-istana'),
        'modal-prasasti': document.getElementById('modal-prasasti'),
        'modal-peta': document.getElementById('modal-peta')
    };

    const cards = document.querySelectorAll('.card-heritage');

    function openModal(modalId) {
        const modal = modalMap[modalId];

        if (modal) {
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeAllModals() {
        Object.values(modalMap).forEach(modal => {
            if (modal) {
                modal.classList.remove('open');
            }
        });

        document.body.style.overflow = '';
    }

    cards.forEach(card => {

        const modalRef = card.getAttribute('data-modal');

        if (modalRef && modalMap[modalRef]) {

            card.addEventListener('click', (e) => {
                e.stopPropagation();
                openModal(modalRef);
            });

            card.setAttribute('tabindex', '0');

            card.addEventListener('keypress', (e) => {

                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(modalRef);
                }

            });
        }

    });

    Object.values(modalMap).forEach(modal => {

        if (!modal) return;

        const closeBtn = modal.querySelector('.close-modal');

        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeAllModals();
            });
        }

        modal.addEventListener('click', (e) => {

            if (e.target === modal) {
                closeAllModals();
            }

        });

    });

    document.addEventListener('keydown', (e) => {

        if (e.key === 'Escape') {
            closeAllModals();
        }

    });

    const allImgs = document.querySelectorAll('.img-heritage');

    allImgs.forEach(img => {

        img.addEventListener('error', function () {

            const parentCard = this.closest('.card-heritage');

            let titleHint = '';

            if (parentCard) {

                const heading = parentCard.querySelector('h3');

                if (heading) {
                    titleHint = heading.innerText;
                }
            }

            if (titleHint.includes('Istana')) {

                this.src = 'https://placehold.co/600x420/2b764b/f4f0e6?text=Istana+Bogor';

            } else if (titleHint.includes('Prasasti')) {

                this.src = 'https://placehold.co/600x420/876e46/fff7ec?text=Prasasti+Batutulis';

            } else if (titleHint.includes('Museum')) {

                this.src = 'https://placehold.co/600x420/547d3a/fef9ef?text=Museum+PETA';

            } else {

                this.src = 'https://placehold.co/600x420/9b875e/fef3df?text=Warisan+Bogor';

            }

        });

    });

})();