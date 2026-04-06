switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Id = 0
        var Name = ""
        security()

        function Get() {
            //Request Get Datatable
            axios.get(`${url}/Departament/GetAll`,{
                
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $('#table').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'name' },

                            ],
                            aLengthMenu: [[25, 50, 100], [25, 50, 100]],
                            "order": [[0, "asc"]],

                            //Cambiando el Lenguaje por defecto a Español
                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_ de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                "sInfoPostFix": "",
                                "sSearch": "Buscar:",
                                "sUrl": "",
                                "sInfoThousands": ",",
                                "sLoadingRecords": "Cargando...",
                                "oPaginate": {
                                    "sFirst": "Primero",
                                    "sLast": "Último",
                                    "sNext": ">",
                                    "sPrevious": "<"
                                },
                                "oAria": {
                                    "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                }

                            }
                        })

                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            Id = data.id
                            document.getElementById('Name').value = data.name
                            Name = data.name
                            document.getElementById("changeID").innerHTML = "Edición"
                            window.scrollTo(0, 0)
                            swal({
                                title: 'Departamento Seleccionado',
                                icon: `success`,
                                buttons: false,
                                timer: 1000

                            })
                            e.stopPropagation()
                        });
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

        function create() {

            //Espere unos segundos
            waiting()

            if (document.getElementById('Name').value == '') {
                swal({
                    title: 'Valor Vacío',
                    text: 'Debe llenar el recuadro para continuar',
                    icon: `warning`,
                })
            } else {
                if (Id == 0) {
                    axios.post(`${url}/Departament/Post`, {
                        Name: document.getElementById('Name').value
                    }).then(function (response) {

                        document.getElementById('Name').value = ""
                        refreshTable('table', `${url}/Departament/GetAll`)

                        //Alerta Correctamente Guardado
                        swal({
                            title: 'Departamento Guardardo',
                            icon: `success`,
                            buttons: false,
                            timer: 1000

                        })
                    }).catch(function (error) {
                        if (error.response) {
                            swal({
                                title: "Error de Connection",
                                text: "Contactarse con Mesa de Ayuda",
                                icon: "error",
                            });
                        }
                    });
                } else {
                    axios.put(`${url}/Departament/Put/${Id}/${Name}`, {
                        ID: Id,
                        Name: document.getElementById('Name').value

                    }).then(function (response) {
                        document.getElementById('Name').value = ""
                        Id = 0
                        refreshTable('table', `${url}/Departament/GetAll`)
                        document.getElementById("changeID").innerHTML = "Creación"

                        //Alerta Correctamente Guardado
                        swal({
                            title: 'Departamento Guardardo',
                            icon: `success`,
                            buttons: false,
                            timer: 1000

                        })
                    }).catch(function (error) {
                        if (error.response) {
                            swal({
                                title: "Error de Connection",
                                text: "Contactarse con Mesa de Ayuda",
                                icon: "error",
                            });
                        }
                    });
                }
            }
        }
        break;
}


