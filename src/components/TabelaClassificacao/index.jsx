import React from 'react';
import styles from './TabelaClassificacao.module.css';

const TabelaClassificacao = () => {
    const classificacoes = [
        { faixa: 'Abaixo de 18,5', texto: 'Abaixo do peso', classe: 'azul' },
        { faixa: '18,5 - 24,9', texto: 'Peso normal', classe: 'verde' },
        { faixa: '25,0 - 29,9', texto: 'Sobrepeso', classe: 'amarelo' },
        { faixa: '30,0 - 34,9', texto: 'Obesidade I', classe: 'laranja' },
        { faixa: '35,0 - 39,9', texto: 'Obesidade II', classe: 'vermelho' },
        { faixa: 'Acima de 40,0', texto: 'Obesidade III', classe: 'vermelhoEscuro' }
    ];

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Tabela de Classificação IMC:</h3>
            <div className={styles.lista}>
                {classificacoes.map((item, index) => (
                    <div key={index} className={styles.item}>
                        <span className={styles.faixa}>{item.faixa}</span>
                        <span className={`${styles.classificacao} ${styles[item.classe]}`}>
                            {item.texto}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TabelaClassificacao;