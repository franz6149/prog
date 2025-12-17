document.addEventListener("DOMContentLoaded", function() {
    
    // Seleziona tutti i dettagli (le sezioni a tendina)
    const details = document.querySelectorAll("details");

    details.forEach((detail) => {
        detail.addEventListener("toggle", () => {
            // Se questa sezione è stata aperta...
            if (detail.open) {
                // ...chiudi tutte le altre
                details.forEach((otherDetail) => {
                    if (otherDetail !== detail) {
                        otherDetail.removeAttribute("open");
                    }
                });
            }
        });
    });

});