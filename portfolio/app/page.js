import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.quadrado}>
        <img src="eu.jpg"></img>

        <div className={styles.texto}>
          <h1>Lorenna Meneses de Almeida</h1>
          <p>
            Sou Lorenna, estudante de ciência da computação da Universidade
            Católica de Pernambuco, atualmente estou cursando o 5º período e
            cada vez mais encontro novos desafios e novas paixões na faculdade.
            O ramo que mais me interesso é Front-end, mas espero trabalhar com
            ambos no futuro, pórem design é uma paixão a longo prazo.
          </p>
        </div>
      </div>
    </main>
  );
}
