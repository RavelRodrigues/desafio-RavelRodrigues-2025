# Abrigo de Animais - Projeto de Estágio

Este projeto resolve o desafio de organização de um abrigo de animais, encontrando pessoas aptas a adotar os animais conforme suas preferências de brinquedos.

## Diferenciais

- Cobertura completa das regras do desafio (gatos, Loco, ordem dos brinquedos, limite de 3 animais por pessoa, empates).
- Validação robusta de entradas (animais e brinquedos inválidos ou duplicados).
- Código modular e organizado, com base de dados separada e funções auxiliares claras.
- Preparado para Node.js e testes automatizados com Jest.
- Entrada padronizada (maiúsculas/minúsculas) e saída consistente em formato { lista: [...], erro: ... }.
- Fácil manutenção e extensão para novos animais, brinquedos ou regras.

## Teste rápido

bash
npm install
npm test


## Exemplo de uso

javascript
import { AbrigoAnimais } from './AbrigoAnimais.js';

const abrigo = new AbrigoAnimais();
const resultado = abrigo.encontraPessoas("bola,corda", "osso,bola", "rex,mimi");
console.log(resultado);
// { erro: null, lista: ["Mimi - pessoa 1", "Rex - pessoa 2"] }


## Principais regras implementadas

- **Ordem dos brinquedos**: Pessoa deve ter os brinquedos favoritos na sequência correta
- **Gatos não compartilham**: Cada gato precisa de brinquedos exclusivos  
- **Loco especial**: Ignora ordem se tiver companhia
- **Máximo 3 animais** por pessoa
- **Empate vai para o abrigo**: Se ambos podem adotar, animal fica no abrigo

## Estrutura

AbrigoAnimais.js    # Lógica principal
animais.js          # Base de dados
tests/              # Testes Jest


