const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">Precio: ${price.toLocaleString('es-CL')}</p>
        <p className="text-muted">Ingredientes: {ingredients.join(", ")}</p>
        <div className="d-flex gap-2">
          <button className="btn btn-primary">Ver más 👀</button>
          <button className="btn btn-success">Añadir 🛒</button>
        </div>
      </div>
    </div>
  )
}

export default CardPizza
