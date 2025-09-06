class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.brinquedosValidos = new Set([
      "RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE",
    ]);
  }

  encontraPessoas(brinquedos1, brinquedos2, ordemAnimais) {
    try {
      const pessoa1 = brinquedos1.split(",").map((b) => b.trim());
      const pessoa2 = brinquedos2.split(",").map((b) => b.trim());
      const animaisOrdem = ordemAnimais.split(",").map((a) => a.trim());

      if (this.temDuplicados(pessoa1) || this.temDuplicados(pessoa2)) {
        return { erro: "Brinquedo inválido" };
      }
      if (
        !this.todosValidos(pessoa1) ||
        !this.todosValidos(pessoa2)
      ) {
        return { erro: "Brinquedo inválido" };
      }

      if (this.temDuplicados(animaisOrdem)) {
        return { erro: "Animal inválido" };
      }
      for (const a of animaisOrdem) {
        if (!this.animais[a]) {
          return { erro: "Animal inválido" };
        }
      }

      const resultado = [];
      const adotados = { pessoa1: 0, pessoa2: 0 };

      for (const animal of animaisOrdem) {
        const info = this.animais[animal];
        let quemFica = "abrigo";

        if (animal === "Loco") {
          if (
            adotados.pessoa1 > 0 && adotados.pessoa1 < 3
          ) { 
            quemFica = "pessoa 1";
            adotados.pessoa1++;
          } else if (
            adotados.pessoa2 > 0 && adotados.pessoa2 < 3
          ) {
            quemFica = "pessoa 2";
            adotados.pessoa2++;
          }
        } else {
          const p1 = this.verificaPreferencia(
            pessoa1, info.brinquedos, info.tipo
          );
          const p2 = this.verificaPreferencia(
            pessoa2, info.brinquedos, info.tipo
          );

          if (p1 && !p2 && adotados.pessoa1 < 3) {
            quemFica = "pessoa 1";
            adotados.pessoa1++;
          } else if (p2 && !p1 && adotados.pessoa2 < 3) {
            quemFica = "pessoa 2";
            adotados.pessoa2++;
          }
        }

        resultado.push(`${animal} - ${quemFica}`);
      }

      return { lista: resultado.sort() };
    } catch (e) {
      return { erro: "Erro inesperado" };
    }
  }

  verificaPreferencia(listaPessoa, brinquedosAnimal, tipoAnimal) {
    if (tipoAnimal === "gato") {
      let i = 0;
      for (const b of listaPessoa) {
        if (b === brinquedosAnimal[i]) {
          i++;
          if (i === brinquedosAnimal.length) return true;
        }
      }
      return false;
    } else {
      let i = 0;
      for (const b of listaPessoa) {
        if (b === brinquedosAnimal[i]) {
          i++;
          if (i === brinquedosAnimal.length) return true;
        }
      }
      return false;
    }
  }

  temDuplicados(lista) {
    return new Set(lista).size !== lista.length;
  }

  todosValidos(lista) {
    return lista.every((b) => this.brinquedosValidos.has(b));
  }
}

export { AbrigoAnimais as AbrigoAnimais };
