switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()
        var date = new Date()
        var month
        var day

        function confirmMonth() {
            if (date.getMonth() < 10)
                month = `0${date.getMonth()}`
        }

        function confirmDay() {
            if (date.getDate() < 10)
                day = `0${date.getDate()}`
            else
                day = `${date.getDate()}`

        }

        function Get() {
            confirmMonth()
            confirmDay()
            axios.get(`${url}/Assistance/SearchT/${date.getFullYear()}-${month}-${day}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var myTable = $('#table').DataTable({
                        dom: 'Bfrtip',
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

                    var axis = {
                        id: 'v',
                        min: 0,
                        title: {
                            text: 'Registros',
                        },
                    };

                    var chart = Highcharts.chart(container[0], {
                        chart: {
                            type: "pie",
                        },
                        title: {
                            text: 'Tardanza de Usuarios',
                        },
                        subtitle: {
                            text: ''
                        },
                        xAxis: {
                            type: 'category',
                            labels: {
                                rotation: -50,
                            }
                        },
                        yAxis: axis,
                        series: [
                            {
                                name: "Cantidad",
                                data: chartData(myTable)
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
                        return $.map(counts, function (val, date) {
                            return {
                                name: date,
                                y: val,
                            };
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

        function search() {
            waiting()
            var Start = document.getElementById('Start').value

            switch (Start, true) {
                case Start == "":
                    swal({
                        title: "Ingrese la fecha de Inicio",
                        icon: "warning",
                    });
                    break;
                default:
                    refreshTable('table', `${url}/Assistance/SearchT/${Start}`)
                    swal({
                        title: "Asistencias Encontradas",
                        icon: "success",
                        buttons: false,
                        timer: 2000
                    });
                    break;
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