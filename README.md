# CashFlow Converter 💱

Este é um conversor de moedas em tempo real que desenvolvi para praticar a integração de APIs e a arquitetura limpa em JavaScript. A aplicação permite converter valores entre diversas moedas (BRL, USD, EUR, GBP, JPY, CAD) utilizando cotações atualizadas.

# 📋 Sobre o Projeto

O objetivo inicial era criar um conversor simples com taxas fixas. Porém, evoluí o projeto para consumir dados reais da **Frankfurter API** . O foco principal não foi apenas "fazer funcionar", mas escrever um código organizado, onde cada função tem uma responsabilidade única e clara.

# 📸 Demonstração

![Demostração do CashFlow](demo/demo.gif)

## ✨ Funcionalidades

* **Cotação em tempo real:** Conexão direta com API externa para buscar valores atualizados.
* **Conversão multi-moeda**: Suporte para Real, Dólar, Euro, Libra, Iene e Dólar Canadense.
* **Validação dos dados:** Impede cálculos com valores inválidos ou moedas iguais.
* **Feedback de interface:** O botão muda de estado ("Buscando...") para informar ao usuário que o processo está ocorrendo.

## 🚀 Meus Aprendizados Técnicos

Este projeto foi fundamental para eu entender como o Front-End se comunica com o mundo externo. Aqui estão os principais conceitos que consolidei:

**1. Arquitetura de Funções**

* `getInputs:` Coleta dados.
* `validate:` Apenas verifica se os dados são válidos.
* `calculateConversion:` Busca e calcula.
* `updateUI:` Atualiza a tela.
* `handleConversion:` Coordena tudo.

**Aprendizado:** Codigo mais claro e fácil de manter.

**2. JavaScript Assíncrono (Async/Await)**

Entendi a diferença entre código síncrono e assíncrono, usei `async/await` para esperar respostas da internet/API e evitar cálculos com dados `undefined`.

**3. Fetch API e Integração**

* Usei `Fetch()` para requisições HTTP. 
* Converti respostas com `response.json()`. 
* Tratei erros com `try/catch` e `response.ok`.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica e formulários.
* **CSS3:** Estilização responsiva e feedback visual.
* **JavaScript (ES6+):** Manipulação de DOM, Async/Await e Fetch API.
* **API:** Frankfurter API (para buscar dados financeiros).

## 🔧 Como Executar o Projeto

1.  Clone este repositório:
    ```bash
    git clone https://github.com/Breno-Oliveira10/CashFlow-converter.git
    ```
2.  Abra o arquivo `index.html` no seu navegador de preferência.

3.  Escolha as moedas e clique em converter!

Este projeto foi desenvolvido para fins de estudo e aprimoramento em desenvolvimento front-end.