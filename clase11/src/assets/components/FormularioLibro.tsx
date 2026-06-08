import { useState } from "react";
import {type Libro} from "../types/Libro";

type FormularioLibroProps = {
    agregarLibro: (libro: Libro) => void; 
}

function FormularioLibro ({agregarLibro}: FormularioLibroProps) {
    const [titulo, setTitulo] = useState('');
    const [autor, setAutor] = useState('');
    const [genero, setGenero] = useState('');

function preventEnvionamiento(event: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (
        !titulo.trim() ||
        !autor.trim() ||
        !genero.trim()
    ) {
        alert('Por favor, complete todos los campos');
        return;
    }}

    // .map lo que hace es recorrer el array de libros y asignar un nuevo id a cada libro, sumando 1 al id del último libro en la lista. Si la lista está vacía, se asigna el id 1 al nuevo libro.
