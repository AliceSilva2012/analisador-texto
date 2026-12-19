import json
import sys  # Módulo nativo para ler dados vindos de fora (como do Node)

# Lê o texto enviado pelo Node via entrada padrão (stdin)
conteudo = sys.stdin.read()

linhas = conteudo.splitlines()
palavras = conteudo.split()

palavra_mais_longa = ""
for palavra in palavras:
    limpa = palavra.strip(".,!?;:")
    if len(limpa) > len(palavra_mais_longa):
        palavra_mais_longa = limpa

frequencia = {}
for palavra in palavras:
    limpa = palavra.strip(".,!?;:").lower()
    if limpa in frequencia:
        frequencia[limpa] += 1
    else:
        frequencia[limpa] = 1

resultado = {
    "total_linhas": len(linhas),
    "total_palavras": len(palavras),
    "total_caracteres": len(conteudo),
    "primeira_palavra": palavras[0] if palavras else None,
    "palavra_mais_longa": palavra_mais_longa,
    "frequencia_palavras": frequencia
}

print(json.dumps(resultado, ensure_ascii=False))