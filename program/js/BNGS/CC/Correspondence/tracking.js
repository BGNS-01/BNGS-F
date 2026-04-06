switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()

        //Listado General
        function Get() {
            //Request Get Datatable
            axios.get(`${url}/ComunicationTracking/GetAll`, {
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
                                    { data: 'no' },
                                    { data: 'codeDG' },
                                    { data: 'checkout' },
                                    { data: 'dateCorr' },
                                    { data: 'dateCom' },
                                    { data: 'dateFina' },
                                    { data: 'representative' },
                                    { data: 'headline' },
                                    { data: 'identity' },
                                    { data: 'subject' },
                                    { data: 'annexed' },
                                    { data: 'observations' },
                                    { data: 'user' },
                                    { data: 'category' },
                                    { data: 'state' },
                                    { data: 'addressedTo' },
                                    { data: 'documentLocation' },
                                    { data: 'typeDocument' },

                                ],
                                "order": [[0, "desc"]],
                                aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],

                                //Cambiando el Lenguaje por defecto a Español
                                language: {
                                    "sProcessing": "Procesando...",
                                    "sLengthMenu": "Mostrar _MENU_ registros",
                                    "sZeroRecords": "No se encontraron resultados",
                                    "sEmptyTable": "Ningún dato disponible en esta tabla",
                                    "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                                    "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
                                    "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                                    "sInfoPostFix": "",
                                    "sSearch": "Buscar:",
                                    "sUrl": "",
                                    "sInfoThousands": ",",
                                    "sLoadingRecords": "Cargando...",
                                    "oPaginate": {
                                        "sFirst": "Primero",
                                        "sLast": "Último",
                                        "sNext": "Siguiente",
                                        "sPrevious": "Anterior"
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
                                $('#trackingtable').DataTable().destroy();
                                tracking(data.no)
                                $('#modalTracking').modal();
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
        break;
}