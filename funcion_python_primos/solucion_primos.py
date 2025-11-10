"""
Solución para encontrar números primos en una lista
"""

from typing import List
from functools import lru_cache


@lru_cache(maxsize=10000)
def es_primo_cached(n: int) -> bool:
    """
    Verifica si un número es primo con caché de resultados.
    
    Ventajas:
    - Excelente para listas con números duplicados
    - Reutiliza cálculos previos automáticamente
    - Eficiente en memoria (solo cachea resultados consultados)
    
    Complejidad: 
    - Primer cálculo: O(√n) por número único
    - Cálculos repetidos: O(1)
    """
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    
    # Optimización: verificar divisibilidad por 3
    if n % 3 == 0:
        return n == 3
    
    # Verificar solo números de la forma 6k ± 1
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    
    return True


def filtrar_primos(numeros: List[int]) -> List[int]:
    """
    Filtra números primos de una lista usando caché.
    
    Args:
        numeros: Lista de números enteros
        
    Returns:
        Lista con solo los números primos, manteniendo orden y duplicados
        
    Ejemplo:
        >>> filtrar_primos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
        [2, 3, 5, 7]
        
        >>> filtrar_primos([7, 11, 7, 13, 11, 7])
        [7, 11, 7, 13, 11, 7]
    """
    return [num for num in numeros if es_primo_cached(num)]


# Ejemplo de uso
if __name__ == "__main__":
    # Ejemplo básico
    numeros = [1, 2, 11, 4, 5, 6, 11, 8, 9, 10, 11, 12, 13, 3, 15]
    resultado = filtrar_primos(numeros)
    
    print("Función para encontrar números primos")
    print("=" * 50)
    print(f"Lista original: {numeros}")
    print(f"Primos encontrados: {resultado}")
    
    # Mostrar estadísticas del caché
    print(f"\nEstadísticas del caché: {es_primo_cached.cache_info()}")
