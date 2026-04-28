// Regla: Utilice OOP y Módulos
export class DogAPI {
    constructor() {
        this.baseUrl = 'https://dog.ceo/api';
    }

    /**
     * Obtiene la lista de todas las razas de perros
     * @returns {Promise<Array>} Arreglo con los nombres de las razas
     */
    async getBreeds() {
        try {
            const response = await fetch(`${this.baseUrl}/breeds/list/all`);
            const data = await response.json();
            // Object.keys extrae solo los nombres de las razas del objeto JSON
            return Object.keys(data.message); 
        } catch (error) {
            console.error("Error al obtener las razas:", error);
            return [];
        }
    }

    /**
     * Obtiene una imagen aleatoria basada en la raza seleccionada
     * @param {string} breed El nombre de la raza
     * @returns {Promise<string>} La URL de la imagen
     */
    async getRandomImageByBreed(breed) {
        try {
            const response = await fetch(`${this.baseUrl}/breed/${breed}/images/random`);
            const data = await response.json();
            return data.message;
        } catch (error) {
            console.error("Error al obtener la imagen:", error);
            return null;
        }
    }
}