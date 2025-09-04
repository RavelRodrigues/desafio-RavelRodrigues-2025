import { ANIMAIS, BRINQUEDOS_VALIDOS } from './animais.js';

class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // NORMALIZAÇÃO DE ENTRADAS
    // Converte todos os brinquedos e animais para maiúsculo e remove espaços extras
    const pessoa1 = brinquedosPessoa1.toUpperCase().split(',').map(b => b.trim());
    const pessoa2 = brinquedosPessoa2.toUpperCase().split(',').map(b => b.trim());
    const ordem = ordemAnimais.toUpperCase().split(',').map(a => a.trim());

    // VALIDAÇÃO DE ANIMAIS
    // Verifica se há duplicados ou se algum animal não existe na base
    if (new Set(ordem).size !== ordem.length || ordem.some(a => !ANIMAIS[a])) {
      return { erro: 'Animal inválido', lista: null };
    }

    // VALIDAÇÃO DE BRINQUEDOS
    // Verifica se cada pessoa possui apenas brinquedos válidos e sem duplicatas
    if (this._temBrinquedoInvalido(pessoa1) || this._temBrinquedoInvalido(pessoa2)) {
      return { erro: 'Brinquedo inválido', lista: null };
    }

    // VARIÁVEIS DE CONTROLE
    let resultado = [];               // Lista final com os animais e adotantes
    let adotadosPessoa1 = 0;          // Quantos animais a pessoa 1 já adotou
    let adotadosPessoa2 = 0;          // Quantos animais a pessoa 2 já adotou
    let gatosAdotadosPessoa1 = [];    // Lista de gatos já adotados pela pessoa 1
    let gatosAdotadosPessoa2 = [];    // Lista de gatos já adotados pela pessoa 2

    // ITERAÇÃO SOBRE A ORDEM DOS ANIMAIS
    for (const nomeAnimal of ordem) {
      const animal = ANIMAIS[nomeAnimal];

      // DEBUG
      // console.log(`Verificando animal: ${nomeAnimal}`, animal);
      // console.log(`Contadores - P1: ${adotadosPessoa1}, P2: ${adotadosPessoa2}`);
      // console.log(`Gatos já adotados - P1: ${gatosAdotadosPessoa1.map(g => g.nome || nomeAnimal)}, P2: ${gatosAdotadosPessoa2.map(g => g.nome || nomeAnimal)}`);

      // Decide quem pode adotar o animal com base nas regras
      const pessoa1Pode = this._podeAdotar(animal, pessoa1, gatosAdotadosPessoa1, resultado);
      const pessoa2Pode = this._podeAdotar(animal, pessoa2, gatosAdotadosPessoa2, resultado);
      
      // DEBUG
      // console.log(`P1 pode adotar ${nomeAnimal}: ${pessoa1Pode}, P2 pode adotar: ${pessoa2Pode}`);

      const adotante = this._decideAdotante(
        animal,
        pessoa1,
        pessoa2,
        adotadosPessoa1,
        adotadosPessoa2,
        gatosAdotadosPessoa1,
        gatosAdotadosPessoa2,
        resultado
      );

      // Atualiza contadores e listas de gatos adotados
      if (adotante === 1) {
        adotadosPessoa1++;
        if (animal.tipo === 'gato') gatosAdotadosPessoa1.push(animal);
      }
      if (adotante === 2) {
        adotadosPessoa2++;
        if (animal.tipo === 'gato') gatosAdotadosPessoa2.push(animal);
      }

      // Adiciona o resultado final para este animal
      if (adotante === 'abrigo') {
        resultado.push(`${this._capitalize(nomeAnimal)} - abrigo`);
      } else {
        resultado.push(`${this._capitalize(nomeAnimal)} - pessoa ${adotante}`);
      }

      // DEBUG
      // console.log(`Adotante do ${nomeAnimal}:`, adotante);
      // console.log(`Resultado parcial:`, resultado);
    }

    // ORDENAR RESULTADO ALFABETICAMENTE
    resultado.sort();

    // DEBUG FINAL
    // console.log('Resultado final:', resultado);

    return { erro: null, lista: resultado };
  }

  // DECIDE QUAL PESSOA PODE ADOTAR
  _decideAdotante(animal, brinquedosPessoa1, brinquedosPessoa2, adotados1, adotados2, gatosP1, gatosP2, resultadoAtual) {
    const pessoa1Pode = this._podeAdotar(animal, brinquedosPessoa1, gatosP1, resultadoAtual);
    const pessoa2Pode = this._podeAdotar(animal, brinquedosPessoa2, gatosP2, resultadoAtual);

    // Regra: se ambos podem adotar, o animal fica no abrigo
    if (pessoa1Pode && pessoa2Pode) return 'abrigo';
    if (pessoa1Pode && adotados1 < 3) return 1;
    if (pessoa2Pode && adotados2 < 3) return 2;
    return 'abrigo';
  }

  // VERIFICA SE A PESSOA PODE ADOTAR
  _podeAdotar(animal, brinquedosPessoa, gatosJaAdotados, resultadoAtual) {
    const { tipo, brinquedos } = animal;

    // Regra Loco: não importa a ordem se houver companhia
    if (animal === ANIMAIS['LOCO']) {
      const temCompanhia = resultadoAtual.length > 0;
      if (temCompanhia) return this._temTodos(brinquedos, brinquedosPessoa);
    }

    // Regra gatos: não dividem brinquedos
    if (tipo === 'gato') {
      for (const gatoAdotado of gatosJaAdotados) {
        // Se algum brinquedo do gato já estiver em uso, não pode adotar
        if (brinquedos.some(b => gatoAdotado.brinquedos.includes(b))) {
          return false;
        }
      }
    }

    // Regra geral: verificar se a pessoa tem todos os brinquedos na ordem correta
    return this._temBrinquedosNaOrdem(brinquedos, brinquedosPessoa);
  }

  // VERIFICA SE TODOS OS BRINQUEDOS ESTÃO NA ORDEM 
  _temBrinquedosNaOrdem(brinquedosFavoritos, brinquedosPessoa) {
    let idx = 0;
    for (const b of brinquedosPessoa) {
      if (b === brinquedosFavoritos[idx]) idx++;
      if (idx === brinquedosFavoritos.length) break;
    }
    return idx === brinquedosFavoritos.length;
  }

  // VERIFICA SE A PESSOA POSSUI TODOS OS BRINQUEDOS (INDEPENDENTE DA ORDEM)
  _temTodos(brinquedosFavoritos, brinquedosPessoa) {
    return brinquedosFavoritos.every(b => brinquedosPessoa.includes(b));
  }

  // VERIFICA SE HÁ BRINQUEDO INVÁLIDO OU DUPLICADO 
  _temBrinquedoInvalido(brinquedos) {
    const set = new Set();
    for (const b of brinquedos) {
      // Retorna true se o brinquedo não for válido ou já estiver na lista
      if (!BRINQUEDOS_VALIDOS.includes(b) || set.has(b)) return true;
      set.add(b);
    }
    return false;
  }

  // CAPITALIZAÇÃO DO NOME DO ANIMAL 
  _capitalize(nome) {
    if (!nome) return nome;
    // Coloca a primeira letra maiúscula e o restante minúsculo
    return nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
  }
}

// Export para ES6
export { AbrigoAnimais };