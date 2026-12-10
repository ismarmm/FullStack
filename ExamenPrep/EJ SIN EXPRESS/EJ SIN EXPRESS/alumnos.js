const listaalumnos = [{"Nombre" : "Ana" , "Nota" : 7.5} ,{"Nombre" : "Luis"  , "Nota" :  4}, {"Nombre" : "Marta"  , "Nota" :  9}, {"Nombre" : "Pedro"  , "Nota" :  5}]

function media(alumnos){
    var numero = 0
    array.forEach(element => {
        numero = numero + element[1]
    }
)
    var returnear = numero / alumnos.size()
    return parseFloat(returnear).toFixed(2)
}

module.exports = {listaalumnos, media}

