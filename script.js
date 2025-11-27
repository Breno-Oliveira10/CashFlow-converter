const form = document.getElementById('converter_form');
const amount = document.getElementById('amount');
const currencyFrom = document.getElementById('currency_from');
const currencyTo = document.getElementById('currency_to');
const btnForm = document.getElementById('convert_btn');
const resultContainer = document.getElementById('result_container');


// Objetivo: Pegar os valores do HTML.
function getInputs() {
  
  // lê os .value dos inputs e converte pra NUMBER
  amountValue = Number(amount.value);
  fromValue = currencyFrom.value; // string, não converte para número
  toValue = currencyTo.value;

  // retorna o objeto simples
  const data = {
    amount: amountValue,
    from: fromValue,
    to: toValue
  }

  return(data);
}

// Objetivo: Dizer se os dados são bons para processar.
function validate(data) {
  
  // Se amount for NaN ou menor/igual a zero -> Retorne erro.
  if (isNaN(data.amount) || data.amount <=0) {
    return { isValid: false, message: "O valor deve ser maior que zero." };
  }

  // Se from for igual a to (ex: BRL para BRL) -> Retorne erro.
  if (data.from === data.to) {
    return {isValid: false, message: "Escolha moedas diferentes para converter."};
  }
  return {isValid: true};

}

// Objetivo: Buscar dados na API.
async function calculateConversion(amount, from, to) {

  // Monta a URL dinâmica com os valores do usuário
  const url = `https:api.frankfurter.dev/v1/latest?amount=${amount}&base=${from}&symbols=${to}`;

  try {
    // O Fetch vai buscar os dados.
    const response = await fetch(url);

    // Verifica se a resposta foi ok
    if (!response.ok) {
      throw new Error('Erro na resposta da API');
    }

    // Transforma a resposta em JSON (objeto legível).
    const data = await response.json();

    // A API devolve a resposta
    return data.rates[to];

  } catch (error) {
    console.error('Erro ao buscar moedas para conversão:', error);
    return null;
  }

}

// Objetivo: Transformar um número feio (5.23123) em texto bonito (US$ 5.23).
function formatCurrency(value, currencyCode) {
  
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: currencyCode
  }).format(value);

}

// Objetivo: Atualizar a tela baseada no sucesso ou erro.
// Parâmetros: state (pode ser 'error', 'success', 'loading') e content (a mensagem ou resultado).
function updateUI(state, content) {
  resultContainer.innerHTML = ''; 

  if (state === 'error') {
    const p = document.createElement('p');
    p.className = 'error-message';
    p.textContent = content;
    resultContainer.appendChild(p);
  }

  if (state === 'success') {
    const div = document.createElement('div');
    div.className = 'result';
    div.textContent = content;
    resultContainer.appendChild(div);
  }

}

// Objetivo: Controlar o fluxo quando o botão é clicado
async function handleConversion(event) {
  event.preventDefault();

  const data = getInputs();
  const validation = validate(data);

  if (!validation.isValid) {
    updateUI('error', validation.message);
    return;
  }

  btnForm.disabled = true;
  btnForm.textContent = 'Buscando...';

  const result = await calculateConversion(data.amount, data.from, data.to);

  // Só executa daqui para baixo depois que a API responder
  if (result === null) {
    updateUI('error', "Conversão não encontrada.");
  } else {
    const formatted = formatCurrency(result, data.to);
    updateUI('success', formatted);
  }

  // Restaura o botão
  btnForm.disabled = false;
  btnForm.textContent = 'Converter Agora';

}

form.addEventListener("submit", handleConversion);
