import React from 'react'
import "./NotFoundPage.css"

const NotFoundPage = () => {
  return (
    <div className="contenido"> {/* Anotación de cómo funciona: funciona como contenedor de todo el "cuadro", 
                                tecnicamente la pared. De haber usado solo no_encontrado solo podría 
                                centrar los elementos del cuadro y no al cuadro en sí mismo*/}
        <div className = "no_encontrado">
            <div className="imagenes">
                <img className="sad_face"src="./images/sadface.png" />
                <img className="notfound"src='./images/notfound.png'/>
            </div>
            <span className="texto_no_encontrado">
                Lo sentimos, no encontramos la página
            </span>
        </div>
    </div>
  )
}

export default NotFoundPage
