import {type Libro} from '../types/Libro';
 type Props = {
  libros: Libro[];
  eliminarLibro: (id: number) => void;
}

function ListaLibro({libros, eliminarLibro}: Props) {
    return (
        <section className='tarjeta'>
        <h2>Lista de Libros</h2>

        <p>Cantidad de libros disponibles : {libros.length}</p> 
        {libros.length === 0 ? (
            <p>No hay libros disponibles</p>
        ) : (  
        <div className='lista'>
            {libros.map((libro) => (
                <article className='Ingresar' key={libro.id}>
                    <h3>{libro.titulo}</h3>
                    <p>Autor: {libro.autor}</p>
                    <p>Género: {libro.genero}</p>
                    <button
                    className='boton-eliminar'
                    onClick={() => eliminarLibro(libro.id)}
                    >
                    Eliminar
                    </button>
                </article>
            ))}
        </div>
        )}
    </section> 

    )
}

export default ListaLibro;
