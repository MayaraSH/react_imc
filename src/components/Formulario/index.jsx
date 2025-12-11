import React from 'react';
import styles from './FormularioIMC.module.css';

const FormularioIMC = ({ altura, peso, onAlturaChange, onPesoChange, onCalcular, onLimpar }) => {
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            onCalcular();
        }
    };

    return (
        <div className={styles.formulario}>
            <div className={styles.formGroup}>
                <label className={styles.label}>Altura (metros)</label>
                <input
                    type="number"
                    step="0.01"
                    value={altura}
                    onChange={(e) => onAlturaChange(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ex: 1.75"
                    className={styles.input}
                />
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>Peso (kg)</label>
                <input
                    type="number"
                    step="0.1"
                    value={peso}
                    onChange={(e) => onPesoChange(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ex: 70.5"
                    className={styles.input}
                />
            </div>

            <div className={styles.buttons}>
                <button onClick={onCalcular} className={`${styles.btn} ${styles.btnCalcular}`}>
                    Calcular
                </button>
                <button onClick={onLimpar} className={`${styles.btn} ${styles.btnLimpar}`}>
                    Limpar
                </button>
            </div>
        </div>
    );
};

export default FormularioIMC;