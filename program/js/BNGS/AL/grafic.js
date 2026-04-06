switch (user) {
    case user == null:
        window.location.replace('/index.html')
        break;
    default:
        securityGrafic()
        var container
        var chart
        function Get(column, title) {
            axios.get(`${url}/Equipment/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {

                        var myTable = $('#table').DataTable({
                            data: res.data,
                            columns: [
                                { data: 'classification' },
                                { data: 'description' },
                                { data: 'originE' },
                                { data: 'serial' },
                                { data: 'bn' },
                                { data: 'color' },
                                { data: 'year' },
                                { data: 'tradeMark' },
                                { data: 'exemplar' },
                                { data: 'chassis' },
                                { data: 'licensePlate' },
                                { data: 'status' },
                                { data: 'user' },
                                { data: 'date' },
                                { data: 'dateReal', "visible": false },
                            ],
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
                        chart = new Highcharts.chart('container', {
                            chart: {
                                type: 'pie',
                            },
                            title: {
                                text: title,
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
                        function chartData(myTable) {
                            var counts = {};

                            // Count the number of entries for each position
                            myTable
                                .column(column, { search: 'applied' })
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

        setInterval(() => {
            refreshTable('table', `${url}/Equipment/GetAll`)
            GetLength()
        }, 100000);


        document.getElementById('TypeDocument').addEventListener("change", function (event) {
            var TypeDocument = document.getElementById('TypeDocument').value
            switch (true) {
                case TypeDocument == 'D':
                    $('#table').DataTable().destroy();
                    Get(1, 'Descripciones')
                    break;
                case TypeDocument == 'CA':
                    $('#table').DataTable().destroy();
                    Get(0, 'Clasificaciones')
                    break;
                case TypeDocument == 'F':
                    $('#table').DataTable().destroy();
                    Get(14, 'Fecha de Creación')
                    break;
                case TypeDocument == 'U':
                    $('#table').DataTable().destroy();
                    Get(12, 'Usuario de Creación')
                    break;
            }

        })

        break;

}

