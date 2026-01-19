import React from 'react'

export const BasicTypes = () => {

    const edad: number = 50;
    const firstName: String = "Ezequiel";
    const lastName: String = "Pérez";
    const isTrue: boolean = true;
    const isFalse: boolean = false;

    return (
        <>
            <h3>ELEMENTOS BASICOS</h3>

            {edad} - {firstName} - {lastName} - {!!isTrue ? 'Es Verdadero' : 'Es Falso'}

        </>
    )
}
