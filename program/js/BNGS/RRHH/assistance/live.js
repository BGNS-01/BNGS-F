switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()
        function Get() {
            axios.get(`${url}/Assistance/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    $('#table').DataTable({
                        //Agregando datos recibidos a aray data
                        data: res.data,

                        //Columnas de las tablas
                        columns: [
                            { data: 'id', "visible": false },
                            { data: 'name' },
                            { data: 'departament' },
                            { data: 'identity' },
                            { data: 'dateEntry' },
                            { data: 'dateExit' },
                            { data: 'dateType' },
                            { data: 'note' },
                        ],
                        "order": [[0, "desc"]],
                        aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],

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
            refreshTable('table', `${url}/Assistance/GetAll`)
        }, 10000);

        // Actualiza la Tabla 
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
        break;
}