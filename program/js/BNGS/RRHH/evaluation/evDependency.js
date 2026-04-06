switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Departament = ""
        var result = 0
        security()

        function GetAll() {
            axios.get(`${url}/DepartamentDependency/GetList/${Departament}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $('#table').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    className: 'dt-control',
                                    orderable: false,
                                    data: null,
                                    defaultContent: '',
                                },
                                {
                                    data: 'departament',
                                    render: function b(data) {
                                        return '<h6 class="mb-0 fs--1">' + data + '</h6>'
                                    }
                                },
                                {
                                    data: 'pending',
                                    render: function b(data) {
                                        return '<span class="badge badge-warning">' + data + '</span>'
                                    }
                                },
                                {
                                    data: 'sending',
                                    render: function b(data) {
                                        return '<span class="badge badge-success">' + data + '</span>'
                                    }
                                },
                                {
                                    data: 'received',
                                    render: function b(data) {
                                        return '<span class="badge badge-primary">' + data + '</span>'
                                    }
                                }
                            ],
                            aLengthMenu: [[-1], ["Todos"]],

                            //Cambiando el Lenguaje por defecto a Español
                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "",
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

                        $('#table tbody').on('click', 'td.dt-control', function () {
                            var action = this.id;
                            var tr = $(this).closest('tr');
                            var data = table.row($(this).parents('tr')).data();
                            var row = table.row(tr);
                            if (row.child.isShown()) {
                                // This row is already open - close it
                                row.child.hide();
                                tr.removeClass('shown');
                            } else {
                                // Open this row
                                row.child(format(`table${data.departamentID}`)).show();
                                tr.addClass('shown');
                                GetEvaluation(data.departament, `table${data.departamentID}`)
                            }

                        });


                    }
                })
                .catch(function (error) {
                    if (error.response) {
                        window.location.replace(`./Evaluation.html`)
                    }
                });

        }

        function GetEvaluation(depart, tableID) {
            axios.get(`${url}/EvaluationTracking/GetAll/${depart}/${localStorage.getItem("User")}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var table = $(`#${tableID}`).DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: 'type',
                                    render: function b(data) {
                                        return '<div style="text-align: center"><button data-toggle="tootip" title="Generar ' + data + '" data-placement= "top" id="update" class="btn btn-primary"><i class="bi bi-file-earmark-plus-fill"></i></button><button data-toggle="tootip" data-placement= "top" id="pdf" class="btn btn-danger"><i class="bi bi-file-pdf"></i></button></div>'
                                    }
                                },
                                {
                                    data: 'name',
                                    render: function b(data) {
                                        return '<h6 class="mb-0 fs--1">' + data + '</h6>'
                                    }
                                },
                                { data: 'position' },
                                { data: 'type' },
                                { data: 'date' },
                                {
                                    data: 'status',
                                    render: function b(data) {
                                        if (data == 'Pendiente')
                                            return '<span class="badge badge-warning">' + data + '</span>'
                                        if (data == 'Recibido')
                                            return '<span class="badge badge-primary">' + data + '</span>'
                                        if (data == 'Enviado' || data == 'Completado')
                                            return '<span class="badge badge-success">' + data + '</span>'
                                        if (data == 'Sin Datos')
                                            return '<span class="badge badge-danger">' + data + '</span>'
                                    }
                                }
                            ],
                            aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],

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

                        $('#table tbody').on('click', 'button', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();

                            if (action == 'update') {
                                designAlert(data)
                                e.stopPropagation()
                            }

                            if (action == 'pdf') {
                                pdf(data)
                                e.stopPropagation()
                            }
                        });


                    }
                })
                .catch(function (error) {
                    if (error.response) {
                        swal({
                            title: "Error de Datos",
                            text: "Contactarse con Mesa de Ayuda",
                            icon: "error",
                        });
                    }
                });
        }

        setInterval(() => {
            $('#table').empty();
            $('#table').DataTable().destroy();
            GetAll()
        }, 100000);
        break;
}
