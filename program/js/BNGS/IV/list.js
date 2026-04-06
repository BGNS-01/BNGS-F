switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()
        var List = []
        function Get() {
            axios.get(`${url}/IInstitutions/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    List = res.data
                })
            Inmuebles()
            //SeeCalculatte()
        }

        function Inmuebles() {
            axios.get(`${url}/ITransactionals/GetAllInmuebles`, {
                responseType: 'json'
            })
                .then(function (res) {
                    Calculate(res.data)
                    $(document).ready(function () {

                        $('#table').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: 'rnc',
                                    render: function dt(data) {
                                        var result = GetNameByRNC(data)
                                        return result
                                    }, title: 'RNC'
                                },
                                { data: 'description_active', title: 'Descripción del Activo' },
                                { data: 'edification', title: 'Edificación' },
                                { data: 'solar', title: 'Solar' },
                                { data: 'block', title: 'Manzana' },
                                { data: 'parcel', title: 'Parcela' },
                                { data: 'mtr', title: 'Cantidad de Metros' },
                                { data: 'title_Certificate', title: 'No. Certificado de Titulo' },
                                { data: 'no_register', title: 'No. Registro' },
                                { data: 'no_folio', title: 'No. Folio' },
                                { data: 'no_book', title: 'No. Libro' },
                                { data: 'dc', title: 'DC' },
                                { data: 'ubication', title: 'Ubicación' },
                                { data: 'acquisition_Method', title: 'Metodo de Adquisición' },
                                { data: 'improvements', title: 'Adecuación y/o mejoras' },
                                { data: 'date_purchase', title: 'Fecha de Adquisición' },
                                { data: 'date_register', title: 'Fecha de Registro' },
                                {
                                    data: 'price',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }, title: 'Precio de Adquisición'
                                },
                                {
                                    data: 'deprecation',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }, title: 'Depreciación Acumulada'
                                },
                                {
                                    data: 'book_value',
                                    render: function formatter(data) {
                                        data = +data
                                        data = data.toFixed(2)
                                        data = Intl.NumberFormat("en-US", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        }).format(data)
                                        return data
                                    }, title: 'Valor en Libro'
                                },
                                { data: 'date_system', title: 'Fecha de Usuario' },
                                { data: 'user', title: 'Usuario' },
                            ],

                            scrollY: '500px',
                            scrollCollapse: true,
                            paging: false,
                            scrollX: '500px',
                            aLengthMenu: [[-1], ["Todos"]],

                            //Cambiando el Lenguaje por defecto a Español
                            language: {
                                "sProcessing": "Procesando...",
                                "sLengthMenu": "",
                                "sZeroRecords": "No se encontraron resultados",
                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                "sInfo": "_START_ al _END_ de _TOTAL_ ",
                                "sInfoEmpty": "",
                                "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                "sInfoPostFix": "",
                                "sSearch": "Buscar:",
                                "sUrl": "",
                                "sInfoThousands": ",",
                                "sLoadingRecords": "Cargando...",
                                "oPaginate": {
                                    "sFirst": "",
                                    "sLast": "",
                                    "sNext": "",
                                    "sPrevious": ""
                                },
                                "oAria": {
                                    "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                }

                            }
                        })
                    });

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

        function Vehiculos() {

            axios.get(`${url}/ITransactionals/GetAllVehiculo`, {
                responseType: 'json'
            })
                .then(function (res) {
                    Calculate(res.data)
                    $('#table').DataTable({
                        //Agregando datos recibidos a aray data
                        data: res.data,

                        //Columnas de las tablas
                        columns: [
                            {
                                data: 'rnc',
                                render: function dt(data) {
                                    var result = GetNameByRNC(data)
                                    return result
                                }, title: 'RNC'
                            },
                            { data: 'code_bn', title: 'C. Bienes Nacionales' },
                            { data: 'code_active', title: 'C. Activo Institucional' },
                            { data: 'group_active', title: 'Grupo de Activo' },
                            { data: 'description_active', title: 'Descripción del Activo' },
                            { data: 'brand', title: 'Marca' },
                            { data: 'model', title: 'Modelo' },
                            { data: 'chassis', title: 'Chasis' },
                            { data: 'license_plate', title: 'Placa' },
                            { data: 'color', title: 'Color' },
                            { data: 'year_Vehicule', title: 'Año del Vehiculo' },
                            { data: 'ubication', title: 'Ubicación' },
                            { data: 'date_purchase', title: 'Fecha de Adquisición' },
                            { data: 'date_register', title: 'Fecha de Registro' },
                            {
                                data: 'price',
                                render: function formatter(data) {
                                    data = +data
                                    data = data.toFixed(2)
                                    data = Intl.NumberFormat("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    }).format(data)
                                    return data
                                }, title: 'Precio de Adquisición'
                            },
                            {
                                data: 'deprecation',
                                render: function formatter(data) {
                                    data = +data
                                    data = data.toFixed(2)
                                    data = Intl.NumberFormat("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    }).format(data)
                                    return data
                                }, title: 'Depreciación Acumulada'
                            },
                            {
                                data: 'book_value',
                                render: function formatter(data) {
                                    data = +data
                                    data = data.toFixed(2)
                                    data = Intl.NumberFormat("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    }).format(data)
                                    return data
                                }, title: 'Valor en Libro'
                            },
                            { data: 'date_system', title: 'Fecha de Usuario' },
                            { data: 'user', title: 'Usuario' },
                        ],

                        scrollY: '500px',
                        scrollCollapse: true,
                        paging: false,
                        scrollX: '500px',
                        aLengthMenu: [[-1], ["Todos"]],

                        //Cambiando el Lenguaje por defecto a Español
                        language: {
                            "sProcessing": "Procesando...",
                            "sLengthMenu": "",
                            "sZeroRecords": "No se encontraron resultados",
                            "sEmptyTable": "Ningún dato disponible en esta tabla",
                            "sInfo": "_START_ al _END_ de _TOTAL_ ",
                            "sInfoEmpty": "",
                            "sInfoFiltered": "(filtrado de _MAX_ registros)",
                            "sInfoPostFix": "",
                            "sSearch": "Buscar:",
                            "sUrl": "",
                            "sInfoThousands": ",",
                            "sLoadingRecords": "Cargando...",
                            "oPaginate": {
                                "sFirst": "",
                                "sLast": "",
                                "sNext": "",
                                "sPrevious": ""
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

        function Muebles() {
            axios.get(`${url}/ITransactionals/GetAllMueble`, {
                responseType: 'json'
            })
                .then(function (res) {
                    Calculate(res.data)
                    $('#table').DataTable({
                        //Agregando datos recibidos a aray data
                        data: res.data,

                        //Columnas de las tablas
                        columns: [
                            {
                                data: 'rnc',
                                render: function dt(data) {
                                    var result = GetNameByRNC(data)
                                    return result
                                }, title: 'RNC'
                            },
                            { data: 'code_bn', title: 'C. Bienes Nacionales' },
                            { data: 'code_active', title: 'C. Activo Institucional' },
                            { data: 'group_active', title: 'Grupo de Activo' },
                            { data: 'description_active', title: 'Descripción del Activo' },
                            { data: 'brand', title: 'Marca' },
                            { data: 'model', title: 'Modelo' },
                            { data: 'no_serie', title: 'No. Serie' },
                            { data: 'color', title: 'Color' },
                            { data: 'acquisition_Method', title: 'Metodo de Adquisición' },
                            { data: 'date_purchase', title: 'Fecha de Adquisición' },
                            { data: 'date_register', title: 'Fecha de Registro' },
                            {
                                data: 'price',
                                render: function formatter(data) {
                                    data = +data
                                    data = data.toFixed(2)
                                    data = Intl.NumberFormat("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    }).format(data)
                                    return data
                                }, title: 'Precio de Adquisición'
                            },
                            {
                                data: 'deprecation',
                                render: function formatter(data) {
                                    data = +data
                                    data = data.toFixed(2)
                                    data = Intl.NumberFormat("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    }).format(data)
                                    return data
                                }, title: 'Depreciación Acumulada'
                            },
                            {
                                data: 'book_value',
                                render: function formatter(data) {
                                    data = +data
                                    data = data.toFixed(2)
                                    data = Intl.NumberFormat("en-US", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    }).format(data)
                                    return data
                                }, title: 'Valor en Libro'
                            },
                            { data: 'date_system', title: 'Fecha de Usuario' },
                            { data: 'user', title: 'Usuario' },
                        ],

                        scrollY: '500px',
                        scrollCollapse: true,
                        paging: false,
                        scrollX: '500px',
                        aLengthMenu: [[-1], ["Todos"]],

                        //Cambiando el Lenguaje por defecto a Español
                        language: {
                            "sProcessing": "Procesando...",
                            "sLengthMenu": "",
                            "sZeroRecords": "No se encontraron resultados",
                            "sEmptyTable": "Ningún dato disponible en esta tabla",
                            "sInfo": "_START_ al _END_ de _TOTAL_ ",
                            "sInfoEmpty": "",
                            "sInfoFiltered": "(filtrado de _MAX_ registros)",
                            "sInfoPostFix": "",
                            "sSearch": "Buscar:",
                            "sUrl": "",
                            "sInfoThousands": ",",
                            "sLoadingRecords": "Cargando...",
                            "oPaginate": {
                                "sFirst": "",
                                "sLast": "",
                                "sNext": "",
                                "sPrevious": ""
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
        //Change TipoDocumento
        document.getElementById('TypeSearch').addEventListener("change", function (event) {
            TypeSearch()
        });



        function TypeSearch() {
            $('#table').DataTable().destroy();
            $('#table').empty();
            var select = document.getElementById("TypeSearch").value
            if (select == 'Inmuebles')
                Inmuebles()
            if (select == "Muebles")
                Muebles()
            if (select == "Vehiculos")
                Vehiculos()
        }

        function generate() {
            var select = document.getElementById("TypeSearch").value
            var Title = ''
            var table = $('#table').DataTable();
            if (select == 'Inmuebles')
                Title = 'Inventario de las Instituciones del Estado Bienes Inmuebles'
            if (select == "Muebles")
                Title = 'Inventario de las Instituciones del Estado Bienes Muebles'
            if (select == "Vehiculos")
                Title = 'Inventario de las Instituciones del Estado Bienes Vehículo '

            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
            var y = 20;
            doc.setLineWidth(2);
            doc.text(200, y = y + 30, `${Title}`);

            doc.autoTable({
                startY: 70,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                styles: {
                    minCellHeight: 5,
                    fontSize: 7,
                    fontStyle: 'bold',
                },
                head: [['Total Precio de Adquisición', 'Total Depreciación Acumulada', 'Total Valor en Libro']],
                body: [
                    [document.getElementById("TotalPA").innerHTML, document.getElementById("TotalDA").innerHTML, document.getElementById("TotalVL").innerHTML],
                ]
            })
            let finalY = doc.lastAutoTable.finalY + 20;
            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: finalY,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                styles: {
                    minCellHeight: 5,
                    fontSize: 7,
                }
            })
            window.open(doc.output('bloburl'))
        }

        function Calculate(data) {
            Price = 0
            Deprecation = 0
            Book_value = 0

            for (var i = 0; i < data.length; i++) {
                Price += +(data[i].price)
                Deprecation += +(data[i].deprecation)
                Book_value += +(data[i].book_value)

            }
            document.getElementById("TotalPA").innerHTML = formatter(Price)
            document.getElementById("TotalDA").innerHTML = formatter(Deprecation)
            document.getElementById("TotalVL").innerHTML = formatter(Book_value)

        }

        function refreshT(tableId, urlData) {
            axios.get(`${urlData}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    var json = res.data
                    Calculate(res.data)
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

        function GetNameByRNC(RNC) {
            var result = List.find(element => element.rnc == RNC)
            if (result == undefined) {
                return RNC
            }
            return result.name
        }
        /*function search() {
        
            waiting()
        
            var DateI = document.getElementById('DateI').value
            var DateF = document.getElementById('DateF').value
            var Type = document.getElementById('Type').value
            var TypeSearch = document.getElementById('TypeSearch').value
        
            switch (DateI, DateF, true) {
                case DateI == '' || DateF == '' || Type == '':
                    swal({
                        title: "Campos Vacios",
                        text: "Debe llenar ambos campos",
                        icon: "warning",
                        timer: 2000
                    });
                    break;
                default:
        
                    swal({
                        title: `Datos Encontrados`,
                        icon: `success`,
                        buttons: false,
                        timer: 2000
                    })
                    refreshT('table', `${url}/ITransactionals/GetRange/${DateI}/${DateF}/${Type}/${TypeSearch}`)
                    break;
            }
        
        
        }
        */

        function searchDate() {
            var select = document.getElementById("TypeSearch").value
            var myInput = document.getElementById('myInput').value
            var table = $('#table').DataTable();
            table.search(myInput).draw();
            var tableID = document.getElementById("table")

            Price = 0
            Deprecation = 0
            Book_value = 0

            if (select == 'Inmuebles') {
                for (var i = 1; i < tableID.rows.length; i++) {
                    var valorPrice = + tableID.rows[i].cells[17].innerHTML.replaceAll(",", "")
                    Price += +(valorPrice)
                    var valorDeprecation = + tableID.rows[i].cells[18].innerHTML.replaceAll(",", "")
                    Deprecation += +(valorDeprecation)
                    var valorBook_value = + tableID.rows[i].cells[19].innerHTML.replaceAll(",", "")
                    Book_value += +(valorBook_value)
                }
                document.getElementById("TotalPA").innerHTML = formatter(Price)
                document.getElementById("TotalDA").innerHTML = formatter(Deprecation)
                document.getElementById("TotalVL").innerHTML = formatter(Book_value)
            }
            if (select == "Muebles") {

                for (var i = 1; i < tableID.rows.length; i++) {
                    var valorPrice = + tableID.rows[i].cells[12].innerHTML.replaceAll(",", "")
                    Price += +(valorPrice)
                    var valorDeprecation = + tableID.rows[i].cells[13].innerHTML.replaceAll(",", "")
                    Deprecation += +(valorDeprecation)
                    var valorBook_value = + tableID.rows[i].cells[14].innerHTML.replaceAll(",", "")
                    Book_value += +(valorBook_value)
                }
                document.getElementById("TotalPA").innerHTML = formatter(Price)
                document.getElementById("TotalDA").innerHTML = formatter(Deprecation)
                document.getElementById("TotalVL").innerHTML = formatter(Book_value)
            }
            if (select == "Vehiculos") {
                

                for (var i = 1; i < tableID.rows.length; i++) {
                    var valorPrice = + tableID.rows[i].cells[14].innerHTML.replaceAll(",", "")
                    Price += +(valorPrice)
                    var valorDeprecation = + tableID.rows[i].cells[15].innerHTML.replaceAll(",", "")
                    Deprecation += +(valorDeprecation)
                    var valorBook_value = + tableID.rows[i].cells[16].innerHTML.replaceAll(",", "")
                    Book_value += +(valorBook_value)
                }
                document.getElementById("TotalPA").innerHTML = formatter(Price)
                document.getElementById("TotalDA").innerHTML = formatter(Deprecation)
                document.getElementById("TotalVL").innerHTML = formatter(Book_value)
            }
        }

        setInterval(() => {
            var rows = document.getElementById("tbody").rows.length
            if (rows == 0) {
                Get()
            }
        }, 1000);
        break;
}