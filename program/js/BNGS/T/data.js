switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()

        function GetAllReport() {
            axios.get(`${url}/Tracking/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('TotalDT').innerHTML = `${formatterNum(res.data.length)}`
                    Register()
                    if (res.status == 200) {
                        var myTable = $('#tableReport').DataTable({
                            data: res.data,
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'user' },
                                { data: 'dateUser' },
                                { data: 'date' },
                                { data: 'name' },
                                { data: 'description' },
                                { data: 'departament' },
                                { data: 'job' },
                                { data: 'nameReceive' },
                                { data: 'observations' },
                                { data: 'typeReport' },
                            ],

                            aLengthMenu: [[3, 5, 10], ['3', '5', '10']],

                            // Ordenar de Manera Ascedente
                            order: [[0, 'desc']],

                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_  de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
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

                            },


                        })
                        var container = $('<div/>').insertBefore(myTable.table().container());

                        var axis = {
                            id: 'date',
                            min: 0,
                            title: {
                                text: 'Registros',
                            },
                        };

                        var chart = Highcharts.chart(container[0], {
                            chart: {
                                type: 'line',
                            },
                            title: {
                                text: 'Dirección Técnica',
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

                        GetAllVacations()

                        function chartData(myTable) {
                            var counts = {};

                            // Count the number of entries for each position
                            myTable
                                .column(3, { search: 'applied' })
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
                    }

                });

        }

        function GetAllVacations() {
            axios.get(`${url}/Vacations/GetVacation`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('TotalVacation').innerHTML = `${formatterNum(res.data.length)}`
                    if (res.status == 200) {
                        var myTable = $('#tableVacation').DataTable({
                            data: res.data,
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'nameUser' },
                                { data: 'user' },
                                { data: 'v' },
                                { data: 'name' },
                                { data: 'superior' },
                                { data: 'period' },
                                { data: 'initiation' },
                                { data: 'finalization' },
                                { data: 'reintegrate' },
                                { data: 'days' },
                                { data: 'pendingDay' },
                            ],

                            aLengthMenu: [[3, 5, 10], ['3', '5', '10']],

                            // Ordenar de Manera Ascedente
                            order: [[0, 'desc']],

                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_  de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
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

                            },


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
                                type: "column",
                            },
                            title: {
                                text: 'Vacaciones',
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

                        GetAllEmployed()

                        function chartData(myTable) {
                            var counts = {};

                            // Count the number of entries for each position
                            myTable
                                .column(3, { search: 'applied' })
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
                    }

                });

        }

        function GetAllEmployed() {
            axios.get(`${url}/Employed/GetEmployed`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('TotalEmployed').innerHTML = `${formatterNum(res.data.length)}`
                    if (res.status == 200) {
                        var myTable = $('#tableEmployed').DataTable({
                            data: res.data,
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'user' },
                                { data: 'v' },
                                { data: 'changes' },
                                { data: 'identityCard' },
                                { data: 'name' },
                                { data: 'departament' },
                            ],

                            aLengthMenu: [[3, 5, 10], ['3', '5', '10']],

                            // Ordenar de Manera Ascedente
                            order: [[0, 'desc']],

                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_  de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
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

                            },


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
                                type: "column",
                            },
                            title: {
                                text: 'Empleados',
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

                        GetAllViatico()

                        function chartData(myTable) {
                            var counts = {};

                            // Count the number of entries for each position
                            myTable
                                .column(2, { search: 'applied' })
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
                    }

                });

        }

        function GetAllViatico() {
            axios.get(`${url}/ViaticTracking/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('TotalViaticos').innerHTML = `${formatterNum(res.data.length)}`
                    if (res.status == 200) {
                        var myTable = $('#tableViatico').DataTable({
                            data: res.data,
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'code' },
                                { data: 'user' },
                                { data: 'date' },
                            ],

                            aLengthMenu: [[3, 5, 10], ['3', '5', '10']],

                            // Ordenar de Manera Ascedente
                            order: [[0, 'desc']],

                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_  de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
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

                            },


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
                                type: "column",
                            },
                            title: {
                                text: 'Viatico',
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

                        GetAllSS()

                        function chartData(myTable) {
                            var counts = {};

                            // Count the number of entries for each position
                            myTable
                                .column(3, { search: 'applied' })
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
                    }

                });

        }

        function GetAllSS() {
            axios.get(`${url}/Product/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('TotalSS').innerHTML = `${res.data.length}`
                    if (res.status == 200) {
                        var myTable = $('#tableSS').DataTable({
                            data: res.data,
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'auctionID' },
                                { data: 'description' },
                                { data: 'type' },
                            ],

                            aLengthMenu: [[3, 5, 10], ['3', '5', '10']],

                            // Ordenar de Manera Ascedente
                            order: [[0, 'desc']],

                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "Mostrar _MENU_ registros",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_  de _TOTAL_ registros",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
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

                            },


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
                                text: 'División Subasta',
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
                    }

                });

        }

        function Register() {
            axios.get(`${url}/Register/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById('UserRegister').innerHTML = `${formatterNum(res.data.length)}`
                    axios.get(`${url}/RegisterTracking/GetAll`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            document.getElementById('UserUpdate').innerHTML = `${formatterNum(res.data.length)}`

                        });
                });
        }
        break;
}


