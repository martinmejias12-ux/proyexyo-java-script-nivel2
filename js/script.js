/**
 * Aplicación de una IIFE para evitar contaminar el ámbito global.
 */
(function () {

    /*<------------------------------------------------------------->*/
    /**
     * Accedemos a los datos del DOM
     */
    const contenedorTareas = document.getElementById('contenedor-tareas');
    const formularioTareas = document.getElementById('formulario-tareas');
    const entradaTextoTareas = document.getElementById('entrada-texto-tareas');
    const botonGuardarTarea = document.getElementById('guardar-tarea');
    const contenedorTareasGuardadas = document.getElementById('contenedor-tareas-guardadas');
    const listasTareas = document.getElementById('listas-tareas');

    /*<------------------------------------------------------------->*/

    
    /**
     * Definimos un arreglo donde guardamos todas las tareas
     */
    let arregloDeTareas=[];


    /*<------------------------------------------------------------->*/


    /**
     * Función para guardar en local storage la lista de tareas
     */
    let guardarLocalStorage = () =>{

        localStorage.setItem('almacenarDatos',JSON.stringify(arregloDeTareas))

    };
    
    /*<------------------------------------------------------------->*/

    /**
     * Función para mostrar las tareas en el DOM
     */
    
    const mostrarTareasEnElDom = ()=>{

        // Iteración de cada tarea para agregarla en la lista (li)
        listasTareas.innerHTML='';

        arregloDeTareas.forEach((tarea,index) => {

            let itemLista = document.createElement('li');
            
            let textoItem = document.createTextNode(tarea.textoTarea);

            
            //Para agregar el checkbox y el botón de eliminar
            const checkBox = document.createElement('input');        
            checkBox.type = 'checkBox';
            checkBox.style.margin= '20px';
            

            const botonEliminar = document.createElement('button');
            botonEliminar.type = 'button';
            botonEliminar.textContent= "Borrar";
            botonEliminar.style.margin='20px';

            // Para tachar las tareas que ya fueron realizadas
            checkBox.checked = tarea.tareaCompletada;

            if (tarea.tareaCompletada) {
                itemLista.style.textDecoration= 'line-through';
                itemLista.style.opacity = '0.6';
                
            } else {
                itemLista.style.textDecoration= 'none';
                itemLista.style.opacity = '1';
                
            }


            checkBox.addEventListener('change', ()=>{

                arregloDeTareas[index].tareaCompletada = checkBox.checked;

                if (checkBox.checked) {
                    itemLista.style.textDecorationLine = 'line-through';
                    itemLista.style.opacity = '0.6';
                } else {
                    itemLista.style.textDecorationLine = 'none';
                    itemLista.style.opacity = '1';
                }

                guardarLocalStorage();
                
            });

            botonEliminar.addEventListener('click', ()=>{

                arregloDeTareas = arregloDeTareas.filter(item =>{

                    return item.textoTarea != tarea.textoTarea;
                });

                guardarLocalStorage();

                mostrarTareasEnElDom();

            });
            
            // Para añadir los elementos al DOM
            itemLista.appendChild(checkBox);
            itemLista.appendChild(textoItem);            
            itemLista.appendChild(botonEliminar);
            listasTareas.appendChild(itemLista);

            
    
        }); 

        
        
    };

    /*<------------------------------------------------------------->*/
    
    /**
     * Función para recuperar los datos del localStorage
     */
    const recuperarLocalStorage= ()=>{

        const datosGuardados = localStorage.getItem('almacenarDatos');

        if (datosGuardados) {
            arregloDeTareas = JSON.parse(datosGuardados)
        } else {
            arregloDeTareas = [];
        }
        

        mostrarTareasEnElDom();

    };

    recuperarLocalStorage();


    /*<------------------------------------------------------------->*/
    
    
    /**
     * Creamos la lógica para que con el botón, guardemos la información en el arreglo y la mostremos en el DOM
     * 
     */
    botonGuardarTarea.addEventListener('click', (evento)=>{
        evento.preventDefault();

        const dato = entradaTextoTareas.value;        

        /**
         * Validación para que no se agregue una tarea vacía
         */
        if (dato ==='') {
            alert('Debes agregar una tarea');            
            return
            

            
        } else {  
            // Creación de un objeto para poder tener el texto de la tarea y si esta completada o no
            const nuevaTarea = {
                textoTarea : dato,
                tareaCompletada : false
            };

            //Agregar tareas en el arreglo de tareas
            arregloDeTareas.unshift(nuevaTarea);
            
            // llamado de la función para guardar en el localStorage
            guardarLocalStorage();

            // ejecutamos la función para cargar los datos en el DOM
            mostrarTareasEnElDom();

                   

            entradaTextoTareas.value='';
            
        }    
        
        


    }); 
    
})();