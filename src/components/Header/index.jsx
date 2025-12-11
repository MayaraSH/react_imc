import React from 'react';
import styles from './Header.module.css';

const Header = () => {
    return (
        <div className={styles.header}>
            <h1 className={styles.title}>Calculadora de IMC</h1>
            <p className={styles.subtitle}>Índice de Massa Corporal</p>
        </div>
    );
};

export default Header;