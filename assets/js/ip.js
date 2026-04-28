// Regla: Utilice OOP y Módulos
export class IpAPI {
    /**
     * Realiza una petición fetch a ipify para obtener la IP del cliente
     * @returns {Promise<string>} La dirección IP
     */
    async getClientIP() {
        try {
            const response = await fetch('https://api.ipify.org?format=json');
            const data = await response.json();
            return data.ip;
        } catch (error) {
            console.error("Error al obtener la IP:", error);
            return "No se pudo obtener la IP";
        }
    }
}