
switch (user) {
    case user == null:
        window.location.replace('/index.html')
        break;
    default:
        security()

        /* Grafico de Registros por Provincia */
        function registros() {
            /* cantidad de Registros */
            axios.get(url + '/Lugars', {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {

                        $(document).ready(function () {
                            var myTable = $('#table').DataTable({
                                data: res.data,
                                columns: [
                                    //Data con dependencia
                                    { data: 'provincia' },
                                    { data: 'municipio' },
                                    { data: 'sector' },
                                ],
                                // Ordenar de Manera Ascedente
                                order: [[2, 'asc']],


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
                                    text: 'Cantidad de Registros por Provincia',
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
                                .column(0, { search: 'applied' })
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

        /* Grafico de Ocupaciones */
        function ocupaciones() {
            /* Ocupaciones */
            axios.get(url + '/Lugars', {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {

                        $(document).ready(function () {
                            var myTable = $('#tabla3').DataTable({
                                data: res.data,
                                columns: [
                                    //Data con dependencia
                                    { data: 'provincia' },
                                    { data: 'municipio' },
                                    { data: 'sector' },
                                    { data: 'tipoMensura' },
                                    { data: 'valorMensura' },
                                    { data: 'area' },
                                    { data: 'ocupacion' },
                                ],
                                // Ordenar de Manera Ascedente
                                /*                         order: [[2, 'asc']],
                                 */
                                //Cambia a español el API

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
                                    text: 'Ocupaciones',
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
                            myTable
                                .column(6)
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












