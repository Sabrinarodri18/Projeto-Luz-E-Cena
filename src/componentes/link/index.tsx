import React from 'react'
import styles from './Link.module.css';

const Link = ({ children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  return <a className={styles.link} {...rest}>{children}</a>
};


export default Link
/*ANOTAÇÕA COM MAIOR/MENOR QUE <> 

...rest são todas as propriedades que o ancora recebe, como: href, target etc.. junto com o children*/