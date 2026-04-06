switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:

        List('Departament', "Departament")
        security2()

        function Get() {
            //Request Get Datatable
            axios.get(`${url}/ComunicationTrackings/Send/${localStorage.getItem("User")}`, {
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
                                    { data: 'id', "visible": false },
                                    {
                                        data: null,
                                        className: "center",
                                        defaultContent: "<button data-toggle=\"tooltip\" title=\"Historial\" data-placement=\"top\" id=\"output\" class=\"btn btn-dark\"><i class=\"bi bi-card-list\"></i></button>"
                                    },
                                    { data: 'no' },
                                    { data: 'codeDG' },
                                    { data: 'checkout' },
                                    { data: 'documentLocation' },
                                    { data: 'addressedTo' },
                                    { data: 'user' },
                                    { data: 'subject' },
                                    { data: 'dateC' },
                                    { data: 'state' },
                                    { data: 'category' },
                                    { data: 'typeInput' },
                                    { data: 'name' },
                                    { data: 'identity' },
                                    { data: 'representative' },
                                    { data: 'noTrade' },
                                    { data: 'dateCom' },
                                    { data: 'reference' },
                                    { data: 'annexed' },
                                    { data: 'observations' },
                                ],
                                "order": [[0, "desc"]],
                                aLengthMenu: [[50], [50]],

                                //Cambiando el Lenguaje por defecto a Español
                                language: {
                                    "sProcessing": "Procesando...",
                                    "sLengthMenu": "",
                                    "sZeroRecords": "No se encontraron resultados",
                                    "sEmptyTable": "Ningún dato disponible en esta tabla",
                                    "sInfo": "_START_ - _END_ de _TOTAL_",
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
                                window.location.replace(`./View.html?${data.id}`)
                                e.stopPropagation()
                            });

                            // Al hacer click en uno de los botones
                            $('#table tbody').on('click', 'button', function () {
                                var action = this.id;
                                var data = table.row($(this).parents('tr')).data();
                                if (action == 'output') {
                                    $('#trackingtable').DataTable().destroy();
                                    tracking(data.comunicationID)
                                    $('#modalTracking').modal();
                                    e.stopPropagation()
                                }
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

        setInterval(() => {
            refreshTable('table', `${url}/ComunicationTrackings/Send/${localStorage.getItem('User')}`)
            GetReceived()
            GetDespacho()
        }, 30000);
        break;
}