import React from 'react';
import styles from './Resultado.module.css';

const Resultado = ({ imc, classificacao }) => {
    if (!imc || !classificacao) return null;

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Resultado</h2>
            <div className={styles.content}>
                <div className={styles.item}>
                    <span className={styles.label}>Seu IMC:</span>
                    <span className={styles.valor}>{imc}</span>
                </div>
                <div className={styles.item}>
                    <span className={styles.label}>Classificação:</span>
                    <span className={`${styles.classificacao} ${styles[classificacao.cor]}`}>
                        {classificacao.texto}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Resultado;