import React, { useState } from 'react';
import './global.css';
import Header from './components/Header';
import FormularioIMC from './components/Formulario';
import Resultado from './components/Resultado';
import TabelaClassificacao from './components/TabelaClassificacao';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularIMC = () => {
    const alturaMetros = parseFloat(altura);
    const pesoKg = parseFloat(peso);
    
    if (!alturaMetros || !pesoKg || alturaMetros <= 0 || pesoKg <= 0) {
      alert('Por favor, insira valores válidos');
      return;
    }
    
    const imc = pesoKg / (alturaMetros * alturaMetros);
    const classificacao = obterClassificacao(imc);
    
    setResultado({
      imc: imc.toFixed(2),
      classificacao: classificacao
    });
  };
  
  const obterClassificacao = (imc) => {
    if (imc < 18.5) return { texto: 'Abaixo do peso', cor: 'corAzul' };
    if (imc >= 18.5 && imc < 25) return { texto: 'Peso normal', cor: 'corVerde' };
    if (imc >= 25 && imc < 30) return { texto: 'Sobrepeso', cor: 'corAmarelo' };
    if (imc >= 30 && imc < 35) return { texto: 'Obesidade Grau I', cor: 'corLaranja' };
    if (imc >= 35 && imc < 40) return { texto: 'Obesidade Grau II', cor: 'corVermelho' };
    return { texto: 'Obesidade Grau III', cor: 'corVermelhoEscuro' };
  };
  
  const limparFormulario = () => {
    setAltura('');
    setPeso('');
    setResultado(null);
  };

  return (
    <div className="app-container">
      <div className="app-card">
        <Header />
        
        <FormularioIMC
          altura={altura}
          peso={peso}
          onAlturaChange={setAltura}
          onPesoChange={setPeso}
          onCalcular={calcularIMC}
          onLimpar={limparFormulario}
        />

        {resultado && (
          <Resultado 
            imc={resultado.imc}
            classificacao={resultado.classificacao}
          />
        )}

        <TabelaClassificacao />
      </div>
    </div>
  );
}

export default App;