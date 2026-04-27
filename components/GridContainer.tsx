
type GridTypes = {
    style: string,
    img: string,
    title: string,
    text: string
}

const GridContainer = ({style, img, title,text}:GridTypes) => {
  return (
    <article className={style}>
        <h2>{title}</h2>
        <img src={img} alt='bento-image' />
        <p>{text}</p>
    </article>
  )
}

export default GridContainer