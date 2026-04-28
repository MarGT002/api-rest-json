// Regla: Utilice JS con módulos (importaciones)
import { IpAPI } from './ip.js';
import { DogAPI } from './api.js';
import { UI } from './ui.js';

// Instanciar las clases (OOP)
const ipAPI = new IpAPI();
const dogAPI = new DogAPI();
const ui = new UI();

// Función que se ejecuta cuando el documento carga completamente
document.addEventListener('DOMContentLoaded', async () => {
    
    // 1. Obtener y mostrar la IP del cliente
    const ip = await ipAPI.getClientIP();
    ui.showIP(ip);

    // 2. Obtener las razas y llenar el control select
    const breeds = await dogAPI.getBreeds();
    ui.populateBreedSelect(breeds);

    // 3. Escuchar el evento 'change' del select
    const selectElement = document.getElementById('breed-select');
    selectElement.addEventListener('change', async (event) => {
        // Obtenemos la raza seleccionada por el usuario
        const selectedBreed = event.target.value;
        
        // Mostramos un efecto de carga en la UI
        ui.showLoadingImage();
        
        // Pedimos la imagen a la API
        const imageUrl = await dogAPI.getRandomImageByBreed(selectedBreed);
        
        // Mostramos la imagen en la UI
        ui.showDogImage(imageUrl);
    });
});