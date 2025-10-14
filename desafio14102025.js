// Questão 01: Cadastro de Senha
    function cadastrarSenha() {
      const novaSenha = document.getElementById('novaSenha').value;
      const confirmarSenha = document.getElementById('confirmarSenha').value;
      const resultado = document.getElementById('resultadoSenha');
      
      // Limpar classes anteriores
      resultado.className = 'result';
      
      if (!novaSenha || !confirmarSenha) {
        resultado.textContent = 'Por favor, preencha ambos os campos.';
        resultado.classList.add('warning');
        return;
      }
      
      if (novaSenha !== confirmarSenha) {
        resultado.textContent = 'As senhas não coincidem. Por favor, digite novamente.';
        resultado.classList.add('error');
      } else {
        resultado.textContent = 'Senha cadastrada com sucesso!';
        resultado.classList.add('success');
        
        // Limpar campos após sucesso
        document.getElementById('novaSenha').value = '';
        document.getElementById('confirmarSenha').value = '';
      }
    }

    // Questão 02: Simulação de Empréstimo
    function calcularEmprestimo() {
      const valorEmprestimo = parseFloat(document.getElementById('valorEmprestimo').value);
      const numeroParcelas = parseInt(document.getElementById('numeroParcelas').value);
      const salario = parseFloat(document.getElementById('salario').value);
      const resultado = document.getElementById('resultadoEmprestimo');
      
      // Limpar classes anteriores
      resultado.className = 'result';
      
      // Validações
      if (isNaN(valorEmprestimo) || isNaN(numeroParcelas) || isNaN(salario)) {
        resultado.textContent = 'Por favor, preencha todos os campos com valores válidos.';
        resultado.classList.add('warning');
        return;
      }
      
      if (valorEmprestimo <= 0 || numeroParcelas <= 0 || salario <= 0) {
        resultado.textContent = 'Todos os valores devem ser maiores que zero.';
        resultado.classList.add('warning');
        return;
      }
      
      // Cálculos
      const valorParcela = valorEmprestimo / numeroParcelas;
      const trintaPorcentoSalario = salario * 0.3;
      
      // Verificação de aprovação
      if (valorParcela <= trintaPorcentoSalario) {
        resultado.innerHTML = `
          <strong>Empréstimo Aprovado!</strong><br>
          Valor da parcela: R$ ${valorParcela.toFixed(2)}<br>
          30% do seu salário: R$ ${trintaPorcentoSalario.toFixed(2)}
        `;
        resultado.classList.add('success');
      } else {
        resultado.innerHTML = `
          <strong>Empréstimo Reprovado</strong><br>
          Valor da parcela: R$ ${valorParcela.toFixed(2)}<br>
          30% do seu salário: R$ ${trintaPorcentoSalario.toFixed(2)}<br>
          A parcela excede 30% do seu salário.
        `;
        resultado.classList.add('error');
      }
    }

    // Questão 03: Conversão de Unidades
    function converterUnidade() {
      const metros = parseFloat(document.getElementById('metros').value);
      const unidade = document.getElementById('unidade').value;
      const resultado = document.getElementById('resultadoConversao');
      
      // Limpar classes anteriores
      resultado.className = 'result';
      
      // Validações
      if (isNaN(metros) || metros <= 0) {
        resultado.textContent = 'Por favor, digite um valor válido em metros.';
        resultado.classList.add('warning');
        return;
      }
      
      let valorConvertido;
      let unidadeNome;
      
      // Conversões
      switch (unidade) {
        case 'cm':
          valorConvertido = metros * 100;
          unidadeNome = 'centímetros';
          break;
        case 'mm':
          valorConvertido = metros * 1000;
          unidadeNome = 'milímetros';
          break;
        case 'km':
          valorConvertido = metros / 1000;
          unidadeNome = 'quilômetros';
          break;
        default:
          valorConvertido = 0;
          unidadeNome = '';
      }
      
      resultado.innerHTML = `
        ${metros} metro(s) = <strong>${valorConvertido.toFixed(2)} ${unidadeNome}</strong>
      `;
      resultado.classList.add('info');
    }

    // Questão 04: Teste de Conhecimento
    function verificarResposta() {
      const respostaSelecionada = document.querySelector('input[name="resposta"]:checked');
      const resultado = document.getElementById('resultadoResposta');
      
      // Limpar classes anteriores
      resultado.className = 'result';
      
      if (!respostaSelecionada) {
        resultado.textContent = 'Por favor, selecione uma resposta.';
        resultado.classList.add('warning');
        return;
      }
      
      const resposta = respostaSelecionada.value;
      
      if (resposta === '4') {
        resultado.textContent = 'Resposta Correta! Parabéns!';
        resultado.classList.add('success');
      } else {
        resultado.textContent = 'Resposta Incorreta. Tente novamente.';
        resultado.classList.add('error');
      }
    }

    // Melhorar a UX: Adicionar interações aos inputs de alternativas
    document.addEventListener('DOMContentLoaded', function() {
      const alternatives = document.querySelectorAll('.alternative');
      
      alternatives.forEach(alt => {
        alt.addEventListener('click', function() {
          // Remover a classe 'selected' de todas as alternativas
          alternatives.forEach(a => a.classList.remove('selected'));
          // Adicionar a classe 'selected' à alternativa clicada
          this.classList.add('selected');
        });
      });
    });