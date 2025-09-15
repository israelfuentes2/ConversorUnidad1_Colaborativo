def convertir_base(numero: int, base: int) -> str:
    if numero == 0:
        return "0"
    negativo = numero < 0
    if negativo:
        numero = -numero

    digitos = []
    while numero > 0:
        digitos.append(numero % base)
        numero //= base

    if negativo:
        resultado = "-"
    else:
        resultado = ""

    for d in reversed(digitos):
        if d >= 10:
            resultado += chr(ord('A') + (d - 10))
        else:
            resultado += str(d)
    return resultado


if __name__ == "__main__":
    numero = int(input("Ingrese un número en base 10: "))

    print("Binario     :", convertir_base(numero, 2))
    print("Octal       :", convertir_base(numero, 8))
    print("Hexadecimal :", convertir_base(numero, 16))
