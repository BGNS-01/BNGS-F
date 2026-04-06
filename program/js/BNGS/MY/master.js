switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        security()

        //Id para Edición Código
        var Id = 0;
        var Stock = 0
        var Entry = 0
        var Exit = 0

        /* Listado de Informonth */
        function Get() {
            //Request Get Datatable
            axios.get(`${url}/MYProduct/GetAll`, {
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
                                    data: null,
                                    className: "center",
                                    defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tootip\" title=\"Editar \" data-placement=\"top\" id=\"update\" class=\"btn btn-outline-primary\"><i class=\"bi bi-pen-fill\"></i></button></div>"
                                },
                                { data: 'code' },
                                { data: 'description' },
                                {
                                    data: 'entry',
                                    render: function formatter(data) {
                                        data = +data
                                        data = Intl.NumberFormat().format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'exit',
                                    render: function formatter(data) {
                                        data = +data
                                        data = Intl.NumberFormat().format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'stock',
                                    render: function formatter(data) {
                                        data = +data
                                        data = Intl.NumberFormat().format(data)
                                        return data
                                    }
                                },
                                {
                                    data: 'det_price',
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
                                    data: 'price_und',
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
                            },
                        })

                        // Al hace click en la fila
                        $('#table tbody').on('click', 'tr', function () {
                            var data = table.row(this).data();
                            Id = data.id
                            Stock = data.stock
                            Entry = data.entry
                            Exit = data.exit
                            document.getElementById("AddTitle").innerHTML = 'Editar'
                            document.getElementById('Code').value = data.code
                            document.getElementById('Description').value = data.description
                            document.getElementById('Det_price').value = data.det_price
                            document.getElementById('Price_und').value = data.price_und
                            $("#modalAdd").modal();
                        });

                    }
                })
                .catch(function (error) {

                    //En caso de Error
                    if (error.response) {
                        swal({
                            title: "Error de Connection",
                            text: "Contactarse con Mesa de Ayuda",
                            icon: "error",
                        });
                    }
                });
        }

        /* Generar PDF */
        function generate() {

            var table = $('#table').DataTable();
            table.columns([0,6,7]).visible(false);
            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
            var htmlstring = '';
            var tempVarToCheckPageHeight = 0;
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
            doc.text(310, y = y + 30, "Inventario de Mayordomía ");

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                styles: {
                    minCellHeight: 5
                },
                columnStyles: {
                    3: {
                        textColor: "#ff0000"
                    },
                    4: {
                        fontStyle: 'bold',
                    }
                },
            })
            window.open(doc.output('bloburl'))
            table.columns([0,6,7]).visible(true);
        }

        function add() {
            Id = 0
            $("#modalAdd").modal();
            $('input[type="text"]').val('');
            $('input[type="number"]').val('');
            document.getElementById("AddTitle").innerHTML = 'Agregar'
        }

        function clean() {

            swal({
                title: "Producto Guardado",
                icon: "success",
                timer: 3000
            });
            refreshTable('table', `${url}/MYProduct/GetAll`)
            $('input[type="text"]').val('');
            $('input[type="number"]').val('');
            Id = 0
            $("#modalAdd").modal('hide');
        }

        function save() {
            var Code = +document.getElementById('Code').value
            var Description = document.getElementById('Description').value
            var Det_price = +document.getElementById('Det_price').value
            var Price_und = +document.getElementById('Price_und').value

            switch (true) {
                case Code == "" || Description == "":
                    swal({
                        title: "Campo Vacío",
                        text: "Debe rellenar los Campos Código y Descripción para continuar",
                        icon: "warning",
                    });
                    break;

                case Id == 0:
                    axios.get(`${url}/MYProduct/GetDescription/${Code}`, {
                        responseType: 'json'
                    })
                        .then(function (res) {
                            swal({
                                title: "Código Existente",
                                icon: "warning",
                            });
                        }).catch(function (error) {
                            axios.post(`${url}/MYProduct/Post/${localStorage.getItem('User')}`, {
                                Code: Code,
                                Description: Description,
                                Det_price: Det_price,
                                Price_und: Price_und,
                                Stock: 0,
                                Entry: 0,
                                Exit: 0,
                            }).then(function (response) {
                                clean()
                            }).catch(function (error) {
                                if (error.response) {
                                    swal({
                                        title: "Error de Connection",
                                        text: "Contactarse con Mesa de Ayuda",
                                        icon: "error",
                                    });
                                }
                            });
                        });
                    break;

                default:
                    axios.put(`${url}/MYProduct/Put/${Id}/${localStorage.getItem('User')}`, {
                        ID: Id,
                        Code: Code,
                        Description: Description,
                        Det_price: Det_price,
                        Price_und: Price_und,
                        Stock: Stock,
                        Entry: Entry,
                        Exit: Exit,
                    }).then(function (response) {
                        clean()
                    }).catch(function (error) {
                        if (error.response) {
                            swal({
                                title: "Error de Connection",
                                text: "Contactarse con Mesa de Ayuda",
                                icon: "error",
                            });
                        }
                    });

                    break;

            }
        }

        document.getElementById('Code').addEventListener("keyup", function (event) {
            var select = document.getElementById("Code").value;
            axios.get(`${url}/MYProduct/GetDescription/${select}`, {
                responseType: 'json'
            })
                .then(function (res) {
                    document.getElementById("Code").value = 0
                    swal({
                        title: "Código Existente",
                        icon: "warning",
                        timer: 5000
                    });
                })
                .catch(function (error) {
                });
            if (event.keyCode === 13) {
                event.preventDefault();
                $("#Description").focus();
            }

        });

        document.getElementById('Description').addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                $("#Det_price").focus();
            }
        });

        document.getElementById('Det_price').addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                $("#Price_und").focus();
            }
        });

        document.getElementById('Price_und').addEventListener("keyup", function (event) {
            if (event.keyCode === 13) {
                event.preventDefault();
                save()
            }
        });

        setInterval(() => {
            refreshTable('table', `${url}/MYProduct/GetAll`)
        }, 100000);
        setInterval(() => {
            var rows =document.getElementById("tbody").rows.length
            if(rows == 0){
                Get()
            }
        }, 1000);
        break;
}