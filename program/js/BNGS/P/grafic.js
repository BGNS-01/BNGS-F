switch (user) {
    case user == null:
        window.location.replace('/index.html')
        break;
    default:
        securityG()

        function GetAll() {
            axios.get(`${url}/Planning/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {

                        var myTable = $('#table').DataTable({
                            data: res.data,
                            columns: [

                                { data: 'id', "visible": false },
                                { data: 'name' },
                                { data: 'plot' },
                                { data: 'buildingSite' },
                                { data: 'dc' },
                                { data: 'municipality' },
                                { data: 'certificateTitle' },
                                { data: 'owner' },
                                { data: 'state' },
                                { data: 'solution' },
                                { data: 'user' },
                                { data: 'date' },
                            ],

                            aLengthMenu: [[20, 50, 100 - 1], [20, 50, 100, "Todo"]],

                            // Ordenar de Manera Ascedente
                            order: [[1, 'desc']],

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
                                text: 'Cantidad de Registros por Responsable',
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
                                .column(10, { search: 'applied' })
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

        function GetLength() {
            axios.get(`${url}/Planning/GetLength`, {
                responseType: 'json'
            })
                .then(function (res) {
                    console.log(res.data)
                    document.getElementById('Total').innerHTML = `Total de Registro : ${res.data}`
                });
        }

        setInterval(() => {
            refreshTable('table', `${url}/Planning/Get`)
            GetLength()
        }, 100000);

        break;

}

