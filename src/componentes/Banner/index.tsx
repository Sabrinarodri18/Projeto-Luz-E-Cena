import styles from "./Banner.module.css";

/*para definir um tipo */
type Bannerprops = {
    src: string;
    alt: string;
};

const Banner = ({src, alt}: Bannerprops) => {
  return <img src= {src} alt={alt} className={styles.banner} />
}

export default Banner;
