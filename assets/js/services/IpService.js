/**
 * IpService.js
 * Clase estática OOP para obtener la dirección IP pública del cliente.
 * Intenta varios proveedores en cascada para máxima fiabilidad.
 */

export class IpService {
  /** Proveedores de IP pública ordenados por prioridad */
  static #PROVIDERS = [
    'https://api.ipify.org?format=json',
    'https://api4.my-ip.io/ip.json',
    'https://api.seeip.org/jsonip',
  ];

  /**
   * Obtiene la IP pública del cliente probando proveedores en cascada.
   * @returns {Promise<string>} Dirección IP como string, ej. "189.203.12.4"
   * @throws {Error} si todos los proveedores fallan
   */
  static async getPublicIp() {
    const errors = [];

    for (const providerUrl of IpService.#PROVIDERS) {
      try {
        const response = await fetch(providerUrl, { cache: 'no-store' });

        if (!response.ok) {
          errors.push(`${providerUrl} → HTTP ${response.status}`);
          continue;
        }

        const data = await response.json();

        // Distintos proveedores usan distintas claves
        const ip = data.ip ?? data.IP ?? data.query ?? null;

        if (ip && IpService.#isValidIp(ip)) return ip;

        errors.push(`${providerUrl} → campo IP no reconocido`);
      } catch (err) {
        errors.push(`${providerUrl} → ${err.message}`);
      }
    }

    throw new Error(`No se pudo obtener la IP pública. Detalles: ${errors.join(' | ')}`);
  }

  /**
   * Valida que el string tenga formato IPv4 o IPv6 básico.
   * @param {string} ip
   * @returns {boolean}
   */
  static #isValidIp(ip) {
    const ipv4 = /^(\d{1,3}\.){3}\d{1,3}$/;
    const ipv6  = /^[0-9a-fA-F:]{2,39}$/;
    return ipv4.test(ip) || ipv6.test(ip);
  }
}
