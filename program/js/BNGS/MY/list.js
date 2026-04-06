switch (user) {
    case user = null:
        window.location.replace('/index.html')
        break;
    default:
        var Product = []
        var ProductID = 0
        var Amount = []
        var IDS = []
        var Code = 0

        security()

        function Get() {
            axios.get(`${url}/MYEntries/GetAll`, {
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
                                {
                                    data: null,
                                    className: "center",
                                    defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tootip\" title=\"PDF \" data-placement=\"top\" id=\"pdf\" class=\"btn btn-danger\"><i class=\"bi bi-file-earmark-pdf\"></i></button></div>"
                                },
                                { data: 'code' },
                                { data: 'billCode' },
                                { data: 'no_conduce' },
                                { data: 'departament' },
                                {
                                    data: 'dateAlmacen',
                                    render: function d(data) {
                                        data = editionDate(data)
                                        return data
                                    }
                                },
                                { data: 'amount' },
                                { data: 'codeP' },
                                { data: 'description' },
                                { data: 'user' },
                                { data: 'dateCreate' },
                            ],
                            aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
                            fixedHeader: true,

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
                        Entries()
                        $('#table tbody').on('click', 'button', function () {
                            var action = this.id;
                            var data = table.row($(this).parents('tr')).data();
                            if (action == 'update') {
                                $("#modalEdition").modal();
                                Product = []
                                ProductID = 0
                                Amount = []
                                IDS = []
                                LastAmount = []
                                document.getElementById("tbody").innerHTML = ""
                                Code = data.code
                                document.getElementById("No_conduce").value = data.no_conduce
                                document.getElementById("DateAlmacen").value = data.dateAlmacen
                                axios.get(`${url}/MYEntries/GetEntryByCode/${data.code}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        var Data = res.data
                                        GenerateSel(Data)
                                    }).catch(function (error) {
                                        if (error.response) {
                                            swal({
                                                title: "Error de Connection",
                                                text: "Contactarse con Mesa de Ayuda",
                                                icon: "error",
                                            });
                                        }
                                    });
                            }
                            if (action == 'pdf') {
                                axios.get(`${url}/MYExit/GetExitByCode/${data.code}`, {
                                    responseType: 'json'
                                })
                                    .then(function (res) {
                                        Product = []
                                        ProductID = 0
                                        Amount = []
                                        IDS = []
                                        LastAmount = []
                                        document.getElementById("tbody").innerHTML = ""
                                        var Data = res.data
                                        GenerateSel(Data)
                                        var photo = uniquePhoto(document.getElementById("photo"))
                                        var doc = new jsPDF("p", "mm", "a4");
                                        doc.setFont("Timonth-Roman");
                                        doc.setFontType('bold')
                                        doc.setFontSize(10);
                                        doc.addImage(photo, 'PNG', 80, 10, 50, 40);
                                        doc.text(135, 60, "FACTURA NO. _______");
                                        doc.text(15, 60, 'FECHA: ')
                                        doc.text(15, 70, 'DEPARTAMENTO: ')

                                        doc.setFontType('normal')
                                        doc.text(160, 60, `${data.billCode}`);
                                        doc.text(30, 60, `${data.dateCreate}`)
                                        doc.text(48, 70, `${data.departament}`)

                                        doc.setLineWidth(2);
                                        doc.autoTable({
                                            html: '#tabledata',
                                            startY: 80,
                                            theme: 'grid',

                                            tableLineColor: [189, 195, 199],
                                            styles: {
                                                fontSize: 11,
                                                font: "Times-Roman",
                                                margin: { horizontal: 10 },
                                                minCellHeight: 5,
                                            },
                                            headStyles: {
                                                fillColor: [255, 255, 255],
                                                textColor: [0, 0, 0],
                                            },
                                            footStyles: {
                                                fillColor: [255, 255, 255],
                                                textColor: [0, 0, 0],
                                            },
                                            tableLineColor: [168, 167, 166],
                                            tableLineWidth: 0.1,
                                        })

                                        doc.setFontType('bold')
                                        let finalx = doc.lastAutoTable.finalY + 20; // The y position on the page
                                        doc.text(15, finalx, "DESPACHADO POR: _________________")
                                        doc.text(135, finalx, "RECIBIDO POR: _________________")
                                        window.open(doc.output('bloburl'))

                                    }).catch(function (error) {
                                        if (error.response) {
                                            swal({
                                                title: "Error de Connection",
                                                text: "Contactarse con Mesa de Ayuda",
                                                icon: "error",
                                            });
                                        }
                                    });

                            }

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

        function Entries() {
            var table = $('#table').DataTable();
            table.columns([0, 4, 6]).visible(true);
            table.columns([1, 3, 5]).visible(false);
            refreshTable('table', `${url}/MYEntries/GetAll`)
        }

        function Exits() {
            var table = $('#table').DataTable();
            table.columns([1, 3, 5]).visible(true);
            table.columns([0, 4, 6]).visible(false);
            refreshTable('table', `${url}/MYExit/GetAll`)

        }

        function ProductList() {
            axios.get(`${url}/MYProduct/GetAll`, {
                responseType: 'json'
            })
                .then(function (res) {
                    if (res.status == 200) {
                        var tableProduct = $('#tableProduct').DataTable({
                            //Agregando datos recibidos a aray data
                            data: res.data,

                            //Columnas de las tablas
                            columns: [
                                {
                                    data: 'id',
                                    render: function b(data) {
                                        return '<input data-toggle="tooltip" type="checkbox" data-placement="top" id="selectName"  class="inputsSelect" name="' + data + '"/>'
                                    }
                                },
                                { data: 'code' },
                                { data: 'description' },
                                {
                                    data: 'stock',
                                    "searchable": false
                                },
                            ],
                            aLengthMenu: [[-1], ["Todos"]],
                            fixedHeader: true,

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
                        if (Product.length != 0) {
                            debugger
                            var List = Product.sort()
                            for (var l = 0; l < List.length; l++) {
                                var ProductId = document.getElementsByName(List[l])[0]
                                ProductId.setAttribute('checked', true)
                            }
                        }
                        $('#tableProduct tbody').on('click', 'input', function () {
                            var action = this.id;
                            var data = tableProduct.row($(this).parents('tr')).data();
                            if (action == 'selectName') {
                                const IdConfirm = Product.find(element => element == data.id)
                                const Position = Product.indexOf(element => element == data.id)
                                if (IdConfirm == data.id) {
                                    Product = arrayRemove(Product, data.id)
                                    Amount.splice(Position, 1)
                                    document.getElementById(data.id).remove(0)
                                } else {
                                    ProductID = 0
                                    ProductID = data.id
                                    $("#modalAmount").modal();
                                    document.getElementById("Stock").value = data.stock
                                }
                            }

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

        //Change TipoDocumento
        document.getElementById('TypeSearch').addEventListener("change", function (event) {
            TypeSearch()
        });

        function TypeSearch() {
            var select = document.getElementById("TypeSearch").value
            if (select == 'E')
                Entries()
            else
                Exits()
        }

        function modalJustify() {
            if (document.getElementById("No_conduce").value == "" || document.getElementById("DateAlmacen").value == "") {
                swal({
                    title: "Campo Vacío",
                    text: "Debe rellenar los Campos Vacíos para continuar",
                    icon: "warning",
                });
            } else {
                $("#modalJustify").modal();
            }

        }

        function save() {
            var No_conduce = +document.getElementById("No_conduce").value
            var DateAlmacen = document.getElementById("DateAlmacen").value
            var Justify = document.getElementById("Justify").value
            var User = localStorage.getItem("User")
            var DateCreate = new Date()
            var RDate = new Date()

            switch (true) {
                case Justify == "":
                    swal({
                        title: "Campo Vacío",
                        text: "Debe agregar una justificación!!!",
                        icon: "warning",
                    });
                    break;

                default:
                    axios.delete(`${url}/MYEntries/Delete/${Code}`, {
                    }).then(function (response) {
                        for (var i = 0; i < Product.length; i++) {
                            axios.put(`${url}/MYEntries/Put/${IDS[i]}`, {
                                ID: IDS[i],
                                No_conduce: No_conduce,
                                DateAlmacen: DateAlmacen,
                                Code: +Code,
                                User: User,
                                Date: RDate,
                                DateCreate: DateCreate,
                                Justify: Justify,
                                Amount: +Amount[i],
                                ProductID: +Product[i],
                            }).then(function (response) {
                                clean()

                            }).catch(function (error) {
                                i += -1
                                axios.post(`${url}/MYEntries/Post`, {
                                    No_conduce: No_conduce,
                                    DateAlmacen: DateAlmacen,
                                    Code: +Code,
                                    User: User,
                                    Date: RDate,
                                    DateCreate: DateCreate,
                                    Justify: Justify,
                                    Amount: +Amount[i],
                                    ProductID: +Product[i],
                                }).then(function (response) {
                                    waiting()
                                    if (Product.length == i) {
                                        clean()
                                    }
                                }).catch(function (error) {
                                    waiting()
                                    if (Product.length == i) {
                                        clean()
                                    }
                                });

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
                    break;

            }
        }

        function clean() {
            $(".inputsSelect").prop("checked", false);
            $('input[type="text"]').val('');
            $('input[type="date"]').val('');
            $('input[type="number"]').val('');
            document.getElementById('Justify').value = ''
            $("#modalJustify").modal('hide');
            $("#modalEdition").modal('hide');
            swal({
                title: "Entrada Editada",
                text: "Guardado exitosamente",
                icon: "success",
                buttons: false,
                timer: 2000
            });
            TypeSearch()
        }

        function GenerateSel(Data) {
            for (var w = 0; w < Data.length; w++) {
                document.getElementById("Amount").value = Data[w].amount
                ProductID = Data[w].productID
                Amount.push(document.getElementById('Amount').value)
                Product.push(Data[w].productID)
                IDS.push(Data[w].id)
                var table = ""
                table += "<tr id=\"" + Data[w].productID + "\"><td>" + Data[w].codeP + "</td><td>" + Data[w].description +
                    "</td><td>" + document.getElementById('Amount').value + "</td></tr>"
                document.getElementById("tbody").innerHTML = document.getElementById("tbody").innerHTML + table
                document.getElementById('Total').innerHTML = Product.length
                document.getElementById('Amount').value = ""
            }

        }

        function search() {

            waiting()

            var DateI = document.getElementById('DateI').value
            var DateF = document.getElementById('DateF').value
            var Type = document.getElementById('TypeSearch').value
            if (Type == 'E') Type = "MYEntries"
            if (Type == 'S') Type = "MYExit"

            switch (DateI, DateF, true) {
                case DateI == '' && DateF == '':
                    swal({
                        title: "Campos Vacios",
                        text: "Debe llenar ambos campos",
                        icon: "warning",
                        timer: 2000
                    });
                    break;
                case DateI == '' && DateF != '':
                    waiting()
                    refreshTable('table', `${url}/${Type}/GetRange/null/${DateF}`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
                case DateI != '' && DateF == '':
                    waiting()
                    refreshTable('table', `${url}/${Type}/GetRange/${DateI}/null`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
                default:
                    waiting()
                    refreshTable('table', `${url}/${Type}/GetRange/${DateI}/${DateF}`)
                    swal({
                        title: `Fechas Encontradas`,
                        text: `Las Fechas han sido encontradas exitosamente`,
                        icon: `success`,
                        buttons: false,
                        timer: 1000
                    })
                    break;
            }


        }

        function generate() {
            var select = document.getElementById("TypeSearch").value
            var Title = ''
            var table = $('#table').DataTable();
            var val = 0
            if (select == 'E') {
                Title = 'Listado de Entradas'
                val = 0
            }
            else {
                Title = 'Listado de Salidas'
                val = 1
            }

            table.columns([val]).visible(false);

            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
            var y = 20;
            doc.setLineWidth(2);
            doc.text(310, y = y + 30, `${Title}`);

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                styles: {
                    minCellHeight: 5
                }
            })
            window.open(doc.output('bloburl'))
            table.columns([val]).visible(true);
        }

        setInterval(() => {
            var rows = document.getElementById("tbody").rows.length
            if (rows == 0) {
                Get()
            }
        }, 1000);
        break;
}