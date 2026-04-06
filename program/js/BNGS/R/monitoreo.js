switch (user) {
    case user == null:
        window.location.replace('/index.html')
        break;
    default:

        security()

        // Función Tabla de Datos
        function listar() {
            axios.get(url + '/Auditoria', {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {

                        $(document).ready(function () {
                            var myTable = $('#table').DataTable({
                                data: res.data,
                                columns: [
                                    { data: 'idAuditoria',"visible": false},
                                    { data: 'usuarioCrea' },
                                    { data: 'fechaCrea' },
                                    { data: 'usuarioModifica' },
                                    { data: 'fechaModifica' },
                                    { data: 'equipo' },
                                    { data: 'estado' },
                                    { data: 'provincia' },
                                    { data: 'municipio' },
                                    { data: 'seccion' },
                                    { data: 'barrio' },
                                    { data: 'paraje' },
                                    { data: 'sector' },
                                    { data: 'edificacion' },
                                    { data: 'tipoEdificacion' },
                                    { data: 'mst2Edi' },
                                    { data: 'terreno' },
                                    { data: 'mst2' },
                                    { data: 'tipoMensura' },
                                    { data: 'valorMensura' },
                                    { data: 'dc' },
                                    { data: 'unidad' },
                                    { data: 'areaMensura' },
                                    { data: 'solar' },
                                    { data: 'costoEstimado' },
                                    { data: 'origenDerecho' },
                                    { data: 'estatus' },
                                    { data: 'matricula' },
                                    { data: 'numTitulo' },
                                    { data: 'dateTitulo' },
                                    { data: 'area' },
                                    { data: 'ocupacion' },
                                    { data: 'reporte' },
                                    { data: 'fechaInicio' },
                                    { data: 'fechaConclusion' },
                                    { data: 'usoRecomendado' },
                                    { data: 'comentarios' },
                                    { data: 'x' },
                                    { data: 'y' },

                                    /* { data: {
                                        _:    "edificacion.edificaion1",
                                    }}, */
                                ],
                                // Ordenar de Manera Ascedente
                                order: [[1, 'desc']],

                                aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],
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
                            var container = $('<div/>').insertBefore(myTable.table().container());

                            var chart = Highcharts.chart(container[0], {
                                chart: {
                                    type: 'pie',
                                },
                                title: {
                                    text: 'Cantidad de Registros por Usuario',
                                },
                                series: [
                                    {
                                        data: chartData(myTable),
                                    },
                                ],
                            });

                            // On each draw, update the data in the chart
                            myTable.on('draw', function () {
                                chart.series[0].setData(chartData(myTable));
                            })
                        });
                        function chartData(myTable) {
                            var counts = {};

                            // Count the number of entries for each position
                            myTable
                                .column(1, { search: 'applied' })
                                .data()
                                .each(function (val) {
                                    if (counts[val]) {
                                        counts[val] += 1;
                                    } else {
                                        counts[val] = 1;
                                    }
                                });

                            // And map it to the format highcharts uses
                            return $.map(counts, function (val, key) {
                                return {
                                    name: key,
                                    y: val,
                                };
                            });
                        }

                    }

                });

        }
        break;

}

