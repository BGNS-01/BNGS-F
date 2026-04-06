switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:

        // Seguridad
        var Code = 0
        var All = []
        var val = ""
        report()

        //Lista General
        function GetAll(part) {
            axios.get(`${url}/Viatic/${part}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    val = part
                    All = res.data
                    if (res.status == 200) {
                        Calculate()
                        var table = $('#table').DataTable({

                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'code' },
                                { data: 'identity' },
                                { data: 'name' },
                                { data: 'position' },
                                { data: 'departament' },
                                { data: 'category' },
                                { data: 'days' },
                                {
                                    data: 'breakfast',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'lunch',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'dinner',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'lodging',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'total',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }
                                },
                                { data: 'provinceName' },
                                { data: 'extra' },
                                { data: 'initialDate' },
                                { data: 'finalDate' },
                                { data: 'initialHour' },
                                { data: 'finalHour' },
                                { data: 'statusMoney' },
                                { data: 'dateUser' },
                                { data: 'observations' },
                            ],

                            dom: 'Bfrtip',
                            buttons: [
                                  {
                                        extend: 'excelHtml5',
                                        text: '<button class="btn btn-success">Excel</button>',
                                  },
                            ],
                            aLengthMenu: [[-1], ["Todos"]],
                            "order": [[0, "desc"]],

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
                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            $('#historytable').DataTable().destroy();
                            history(data.code)
                            $('#modalHistory').modal();
                            e.stopPropagation()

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

        function history(id) {
            axios.get(`${url}/ViaticHistory/GetCode/${id}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        $('#historytable').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                { data: 'id', "visible": false },
                                { data: 'code' },
                                { data: 'transmitter' },
                                { data: 'status' },
                                { data: 'receiver' },
                                { data: 'province' },
                                { data: 'dateUser' },
                                { data: 'user' },

                            ],
                            aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],
                            "order": [[0, "desc"]],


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
            var DepartamentID = document.getElementById("DepartamentID").value
            var Start = document.getElementById("Start").value
            var Final = document.getElementById("Final").value

            $('#table').DataTable().destroy();
            GetAll(`Search/${DepartamentID}/${Start}/${Final}`)
        }

        function Calculate() {
            document.getElementById('Total').innerHTML = ""
            document.getElementById('Total').innerHTML += "<thead><tr> <th>Total Desayuno </th><th> Total Comida</th><th>Total Cena</th><th>Total Habitación</th><th>Total General</th></tr></thead><tbody  id=\"BodyTotal\"></tbody>"
            var table = "";

            var tBreakfast = 0
            var tLunch = 0
            var tDinner = 0
            var tLodging = 0
            var Total = 0

            for (var i = 0; i < All.length; i++) {
                tBreakfast += +(All[i].breakfast)
                tLunch += +(All[i].lunch)
                tDinner += +(All[i].dinner)
                tLodging += +(All[i].lodging)
                Total = tBreakfast + tLunch + tDinner + tLodging

            }
            tBreakfast = formatter(tBreakfast)
            tLunch = formatter(tLunch)
            tDinner = formatter(tDinner)
            tLodging = formatter(tLodging)
            Total = formatter(Total)

            table += "<tbody><tr><td>" + tBreakfast +
                "</td><td>" + tLunch +
                "</td><td>" + tDinner +
                "</td><td>" + tLodging +
                "</td><td>" + Total + "</td></tr></tbody>";

            document.getElementById('BodyTotal').innerHTML = table;

            swal({
                title: "Datos Cargados",
                icon: "success",
                buttons: false,
                timer: 1000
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

        function generate() {

            var table = $('#table').DataTable();
            table.columns([0, 3, 13, 18, 20]).visible(false);
            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Times-Roman");
            var pageHeight = 0;
            pageHeight = doc.internal.pageSize.height;
            specialElementHandlers = {
                '#bypassme': function (element, renderer) {
                    return true
                }
            };
            margins = {
                top: 150,
                bottom: 60,
                left: 40,
                right: 40,
                width: 600
            };
            var y = 20;
            doc.setLineWidth(2);
            doc.setFontType('bold')
            doc.text(310, y = y + 30, "Reporte de Nomina - Viatico");
            doc.setFontSize(15);
            doc.text(360, y = y + 28, "Total de Viatico");
            doc.autoTable({
                html: '#Total',
                startY: 100,
                theme: 'grid',
                styles: {
                    minCellHeight: 5,
                    font: "Times-Roman",
                },
                headStyles: {
                    halign: 'center',
                },
                columnStyles: {
                    0: {
                        cellWidth: 142.25,
                        halign: 'center'
                    },
                    1: {
                        cellWidth: 142.25,
                        halign: 'center'
                    },
                    2: {
                        cellWidth: 142.25,
                        halign: 'center'
                    },
                    3: {
                        cellWidth: 142.25,
                        halign: 'center'
                    },
                    4: {
                        cellWidth: 142.25,
                        fontStyle: 'bold',
                        halign: 'center'
                    }
                },
            })

            doc.setFontSize(15);
            doc.text(340, y = y + 100, "Listado de Empleados");
            doc.autoTable({
                html: '#table',
                startY: 200,
                theme: 'grid',
                styles: {
                    fontSize: 5,
                    font: "Times-Roman",
                    margin: { horizontal: 10 },
                    minCellHeight: 5
                }
            })
            doc.save('Reporte Nomina Viatico.pdf');
            table.columns([0, 3, 13, 18, 20]).visible(true);
        }

        function formatter(num) {
            num = +num
            num = num.toFixed(2)
            num = Intl.NumberFormat("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }).format(num)
            return num
        }

        setInterval(() => {
            refreshTable('table', `${url}/Viatic/${part}`)
        }, 100000);

        break;
}