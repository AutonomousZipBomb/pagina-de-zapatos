document.addEventListener('DOMContentLoaded', () => {
    // Map color names to filenames
    const colorMap = {
        'blanco': 'blanco.png',
        'negro': 'negro.png',
        'amarillo': 'amarillo.png',
        'rojo': 'rojo.png'
    };

    // DOM Elements
    const swatches = document.querySelectorAll('.swatch');
    const mainImage = document.getElementById('mainShoeImage');
    const modalImage = document.getElementById('modalShoeImage');

    // Update shoe images function
    function updateShoe(colorKey) {
        const fileName = colorMap[colorKey];
        if (!fileName) return;

        mainImage.src = `img/${fileName}`;
        modalImage.src = `img/${fileName}`;

        swatches.forEach(el => {
            el.classList.remove('active');
            if (el.dataset.color === colorKey) {
                el.classList.add('active');
            }
        });
    }

    // Add click listeners to swatches
    swatches.forEach(swatch => {
        swatch.addEventListener('click', (e) => {
            const color = e.currentTarget.dataset.color;
            updateShoe(color);
        });
    });

    // Initialize with 'blanco' as active
    const initialColor = 'blanco';
    document.querySelector(`.swatch[data-color="${initialColor}"]`).classList.add('active');


    // --- NEW: BUY BUTTON MODAL LOGIC ---
    const buyButton = document.getElementById('buyButton');
    const buyModalElement = document.getElementById('buyModal');
    const sizeDisplay = document.getElementById('selectedSizeDisplay');

    if (buyButton && buyModalElement) {
        buyButton.addEventListener('click', () => {
            // Find the currently selected size radio button
            const selectedSize = document.querySelector('input[name="size"]:checked');
            
            if (selectedSize) {
                sizeDisplay.textContent = selectedSize.value;
            } else {
                sizeDisplay.textContent = "No seleccionada";
            }

            // Use Bootstrap's native JS API to show the modal
            const buyModal = new bootstrap.Modal(buyModalElement);
            buyModal.show();
        });
    }
});