// Regla: Utilice OOP y Módulos
export class UI {
    constructor() {
        this.ipDisplay = document.getElementById('ip-display');
        this.breedSelect = document.getElementById('breed-select');
        this.imageContainer = document.getElementById('image-container');
    }

    /**
     * Muestra la IP en el HTML
     * @param {string} ip La dirección IP
     */
    showIP(ip) {
        this.ipDisplay.textContent = ip;
    }

    /**
     * Llena el elemento <select> con las razas obtenidas
     * @param {Array} breeds Lista de razas
     */
    populateBreedSelect(breeds) {
        // Limpiamos el select primero
        this.breedSelect.innerHTML = '<option value="" disabled selected>Selecciona una raza...</option>';
        
        breeds.forEach(breed => {
            const option = document.createElement('option');
            option.value = breed;
            // Capitalizamos la primera letra para que se vea mejor
            option.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
            this.breedSelect.appendChild(option);
        });
    }

    /**
     * Muestra la imagen del perrito en la tarjeta
     * @param {string} imageUrl URL de la imagen
     */
    showDogImage(imageUrl) {
        if (imageUrl) {
            this.imageContainer.innerHTML = `<img src="${imageUrl}" class="dog-image" alt="Perrito">`;
        } else {
            this.imageContainer.innerHTML = `<p class="text-danger">Error al cargar la imagen.</p>`;
        }
    }

    /**
     * Muestra un mensaje de carga mientras se descarga la imagen
     */
    showLoadingImage() {
        this.imageContainer.innerHTML = `<div class="spinner-border text-primary" role="status">
                                            <span class="visually-hidden">Cargando...</span>
                                         </div>`;
    }
}