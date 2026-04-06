//Listado de Rastreo
function tracking(id) {
    axios.get(`${url}/ComunicationHistory/GetIdList/${id}`, {
        responseType: 'json'
    })
        .then(function (res) {
            if (res.status == 200) {
                document.getElementById('NameR').innerHTML = `Rastreo : ${res.data[0].subject}`
                $('#trackingtable').DataTable({
                    //Agregando datos recibidos a aray data
                    data: res.data,

                    //Columnas de las tablas
                    columns: [
                        { data: 'id', "visible": false },
                        { data: 'documentLocation' },
                        { data: 'state' },
                        { data: 'addressedTo' },
                        { data: 'subject' },
                        { data: 'dateC' },
                        { data: 'user' },

                    ],
                    aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],
                    "order": [[0, "desc"]],


                    //Cambiando el Lenguaje por defecto a Español
                    language: {
                        "sProcessing": "Procesando...",
                        "sLengthMenu": "Mostrar _MENU_ registros",
                        "sZeroRecords": "No se encontraron resultados",
                        "sEmptyTable": "Ningún dato disponible en esta tabla",
                        "sInfo": "_START_ al _END_ de _TOTAL_ ",
                        "sInfoEmpty": "",
                        "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                        "sInfoPostFix": "",
                        "sSearch": "Buscar:",
                        "sUrl": "",
                        "sInfoThousands": ",",
                        "sLoadingRecords": "Cargando...",
                        "oPaginate": {
                            "sFirst": "",
                            "sLast": "",
                            "sNext": ">",
                            "sPrevious": "<"
                        },
                        "oAria": {
                            "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                            "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                        }
                    }
                })

            }
        })
        .catch(function (error) {
            if (error.response) {
                swal({
                    title: "Error de Connection",
                    text: "Contactarse con Mesa de Ayuda",
                    icon: "error",
                });
            }
        });
}

//Convertir DateA a Español
function date() {
    var Diaa = DateA.getDate()
    if (Diaa >= 10) {
        Day = DateA.getDate()
    }
    if (Diaa <= 9) {
        Day = `0${DateA.getDate()}`
    }
    Month = DateA.getMonth() + 1
    if (Month <= 9) {
        Month = `0${Month}`
    }
    else {
        Month = Month
    }
}

function confirmDate(word) {
    if (word.includes("undefined") == true || word == "")
        return `0001-01-01`
    else
        return word
}

//Funcion para agregar el listado a <select>
function List(Id, get) {
    var select = document.getElementById(Id);
    axios.get(`${url}/${get}/GetAll`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            for (var i = 0; i < data.length; i++) {
                var opt = data[i].name
                var el = document.createElement("option");
                el.textContent = opt;
                el.value = data[i].id;
                el.className = 'List'
                select.appendChild(el);
            }
            $(`#${Id}`).selectpicker('refresh');
        })
        .catch(function (error) {
            if (error.response) {
                swal({
                    title: "Error de Connection",
                    text: "Contactarse con Mesa de Ayuda",
                    icon: "error",
                });
            }
        });
}

function addPDF() {
    $('#modalPDF').modal();
}

function PDF() {
    //Read File
    var selectedFile = document.getElementById("output").files;
    if (selectedFile == undefined) {
       return Pdf = ""
    }
    //Check File is not Empty
    if (selectedFile.length > 0) {
        // Select the very first file from list
        var fileToLoad = selectedFile[0];
        // FileReader function for read the file.
        var fileReader = new FileReader();
        var base64 = ''
        // Onload of file read the file content
        fileReader.onload = function (fileLoadedEvent) {
            base64 = fileLoadedEvent.target.result;
            Pdf = base64
            // Print data in console
            return console.log(base64);
        };
        // Convert data to base64
        fileReader.readAsDataURL(fileToLoad);

    }
}

function employedList(departament) {
    var select = document.getElementById("SpecificUser");
    removeOptions(select)
    axios.get(`${url}/Comunication/GetEmployed/${departament}`, {
        responseType: 'json'
    })
        .then(function (res) {
            var data = res.data;
            for (var i = 0; i < data.length; i++) {
                var opt = data[i].name
                var el = document.createElement("option");
                el.textContent = opt;
                el.value = opt;
                select.appendChild(el);
            }
            $(`#SpecificUser`).selectpicker('refresh');
        })
        .catch(function (error) {
            if (error.response) {
                swal({
                    title: "Error de Connection",
                    text: "Contactarse con Mesa de Ayuda",
                    icon: "error",
                });
            }
        });
}