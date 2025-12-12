/*fetchMovies*/
/*fetchMoviesDetails*/

/*useFetch(fetchMovies)*/

import {useEffect, useState} from "react";

/*Hook*/
const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch = true) => { /*<T> significa que guarda cualquier dato*/
    const [data, setData] = useState<T | null>(null); /*Guarda la informacion*/
    const [loading, setLoading] = useState<boolean>(false); /*Indica si la peicion esta en proceso */
    const [error, setError] = useState<Error | null>(null); /*Guarda el error si ocurre alguno*/

/*Ciclo de vida del fetch o proceso de traer info de la API*/
    /*Funcion del Fetch*/
    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const  result = await fetchFunction(); /*Ejecuta el fetch*/

            setData(result); /*Guarda los resultados del fetch*/
        } catch (err){
            setError(err instanceof Error ? err : new Error('An error ocurred'));
        } finally {
            setLoading(false);
        }
    }

    /*Volver al estado inicial*/
    const reset = () => {
        setData(null);
        setLoading(false);
        setError(null);
    }

    /*autoFetch: true*/
    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, []);

    return { data, loading, error, refetch: fetchData, reset };
}

export default useFetch;