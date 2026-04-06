switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Id = 0
        security()

        //Informacion de los Dias Feriados
        function GetAll() {
            axios.get(`${url}/Holiday/GeAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $(document).ready(function () {
                            var table = $('#table').DataTable({
                                //Agregando datos recibidos a aray data
                                data: res.data,

                                //Columnas de las tablas
                                columns: [
                                    { data: 'holidays' },
                                ],
                                "order": [[0, "desc"]],
                                aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],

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

                            // Al hace click en la fila
                            $('#table tbody').on('click', 'tr', function () {
                                var data = table.row(this).data();
                                Id = data.id
                                document.getElementById('Date').value = data.holidays.replace('T00:00:00', '')

                                swal({
                                    title: 'Dia Feriado Seleccionado',
                                    icon: `success`,
                                    buttons: false,
                                    timer: 1000

                                })
                                e.stopPropagation()
                            });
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

            if (document.getElementById('Date').value == '') {
                swal({
                    title: 'Valor Vacío',
                    text: 'Debe llenar el recuadro para continuar',
                    icon: `warning`,
                })
            } else {
                if (Id == 0) {
                    axios.post(`${url}/Holiday/Post`, {
                        Holidays: document.getElementById('Date').value
                    }).then(function (response) {

                        document.getElementById('Date').value = ""
                        refreshTable('table', `${url}/Holiday/GeAll`)

                        //Alerta Correctamente Guardado
                        swal({
                            title: 'Dia Feriado Guardardo',
                            text: 'Dia Feriado Guardado Existosamente',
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
                    axios.put(`${url}/Holiday/Put/${Id}`, {
                        ID: Id,
                        Holidays: document.getElementById('Date').value

                    }).then(function (response) {
                        document.getElementById('Date').value = ""
                        Id = 0
                        refreshTable('table', `${url}/Holiday/GeAll`)

                        //Alerta Correctamente Guardado
                        swal({
                            title: 'Dia Feriado Editado',
                            text: 'Dia Feriado Editado Existosamente',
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

        function refreshTable(tableId, urlData) {
            axios.get(`${urlData}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var json = res.data
                    table = $(tableId).dataTable();
                    oSettings = table.fnSettings();

                    table.fnClearTable(this);

                    for (var i = 0; i < json.length; i++) {
                        table.oApi._fnAddData(oSettings, json[i]);
                    }

                    oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                    table.fnDraw();
                });
        }

        // Espere unos segundos 
        function waiting() {
            swal({
                title: "Espere unos segundos..",
                text: "No presione nada",
                icon: "warning",
                buttons: false
            });
        }
        break;
}